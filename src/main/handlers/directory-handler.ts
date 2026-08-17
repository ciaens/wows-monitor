import { globalShortcut } from 'electron';
import { XMLParser } from 'fast-xml-parser';
import { readdir, readFile, stat } from 'fs/promises';
import { join as pathJoin, normalize as pathNormalize } from 'path';
import { debounceTime } from 'rxjs/operators';
import { DirectoryStatus } from '../../preload/models/directory-status';
import { MatchGroup } from '../../renderer/app/generated/enums/match-group';
import { Region } from '../../renderer/app/generated/enums/region';
import { type ArenaInfo } from '../../renderer/app/generated/models/arena-info';
import { type GameVersion } from '../../renderer/app/generated/models/game-version';
import { isDevelopment } from '../consts';
import { ElectronApiProxy } from '../electron-api-proxy';
import { readJsonSync } from '../helper-functions/file-helpers';
import mainLogger from '../logging/setup-logging';
import { WindowManager } from '../window-manager';

async function safeStat(path: string) {
  try {
    return await stat(path);
  } catch {
    return null;
  }
}

// day.month.year hour:minutes:seconds
function parseDate(value: string) {
  const parts = value.split(' ');
  const dateParts = parts[0].split('.');
  const timeParts = parts[1].split(':');

  return new Date(parseInt(dateParts[2]), parseInt(dateParts[1]) - 1, parseInt(dateParts[0]),
    parseInt(timeParts[0]), parseInt(timeParts[1]), parseInt(timeParts[2]));
}

function parseMatchGroup(value: string): MatchGroup {
  switch (value) {
    case 'pve':
      return MatchGroup.Pve;
    case 'pvp':
      return MatchGroup.Pvp;
    case 'cooperative':
      return MatchGroup.Cooperative;
    case 'ranked':
      return MatchGroup.Ranked;
    case 'clan':
      return MatchGroup.Clan;
    case 'brawl':
      return MatchGroup.Brawl;
    case 'event':
      return MatchGroup.Event;
  }
  return MatchGroup.Pvp;
}

const logger = mainLogger.child({ logger: 'DirectoryHandler' });

export class DirectoryHandler {

  private directoryStatus?: DirectoryStatus | null = null;
  private lastInfoChangeDate?: Date;
  private lastPrefChangeDate?: Date;

  constructor(private readonly apiProxy: ElectronApiProxy,
              private readonly windowManager: WindowManager) {

    if (isDevelopment) {
      globalShortcut.register('Alt+F6', () => {
        this.watcherCallback(true);
      });
    }

    let watcherInterval: NodeJS.Timeout | undefined;
    let preferencesInterval: NodeJS.Timeout | undefined;

    this.apiProxy.actions.directoryChanged$.pipe(debounceTime(1000)).subscribe(async ({ path, versions }) => {
      logger.trace({ path }, 'Directory change detected');

      if (watcherInterval)
        clearInterval(watcherInterval);
      if (preferencesInterval)
        clearInterval(preferencesInterval);

      await this.checkPath(path, versions);

      watcherInterval = setInterval(() => {
        this.watcherCallback().then();
      }, 5000);
      setTimeout(() => this.watcherCallback().then(), 1000);

      preferencesInterval = setInterval(() => {
        this.preferencesCallback(path, versions).then();
      }, 1000);
    });

  }

  private updateStatus(status: DirectoryStatus | null | undefined) {
    this.directoryStatus = status;
    this.apiProxy.sendEvent('directoryStatus', status);
  }


  private async watcherCallback(force: boolean = false) {
    logger.trace({
      directoryStatusExists: !!this.directoryStatus,
      replaysFoldersFound: this.directoryStatus?.replaysFoldersFound
    }, 'File watcher callback');

    if (!this.directoryStatus || !this.directoryStatus?.replaysFoldersFound)
      return;

    for (const replaysFolder of this.directoryStatus.replaysFolders) {
      const infoFilePath = pathJoin(replaysFolder, 'tempArenaInfo.json');
      const fileStats = await safeStat(infoFilePath);
      if (fileStats) {
        const changeDate = fileStats.mtime;
        logger.trace({ infoFilePath, force, changeDate, lastInfoChangeDate: this.lastInfoChangeDate }, 'Temp file found');
        if (force || !this.lastInfoChangeDate || changeDate > this.lastInfoChangeDate) {
          this.lastInfoChangeDate = changeDate;
          const infoFile = readJsonSync<ArenaInfo>(infoFilePath);
          infoFile.dateTime = parseDate(infoFile.dateTime).toJSON();
          infoFile.matchGroup = parseMatchGroup(infoFile.matchGroup as any as string);
          infoFile.region = this.directoryStatus.region;
          this.apiProxy.sendEvent('infoFileUpdated', infoFile);
          logger.trace({ infoFilePath }, 'Temp file is new. Sending to renderer');
        } else {
          logger.trace({ infoFilePath }, 'Temp file is not new');
        }
      } else {
        logger.trace({ infoFilePath }, 'Temp file not found');
      }
    }
  }

  private async preferencesCallback(path: string, versions: { [key: number]: GameVersion }) {
    const config = await this.windowManager.getConfig();
    if (!config.selectedDirectory)
      return;

    const basePath = config.selectedDirectory;
    const preferencesStat = await safeStat(pathJoin(basePath, 'preferences.xml'));
    if (!preferencesStat) {
      return;
    }
    const changeDate = preferencesStat.mtime;
    if (!this.lastPrefChangeDate || changeDate > this.lastPrefChangeDate) {
      this.lastPrefChangeDate = changeDate;
      const tempStatus = {} as DirectoryStatus;
      await this.readPreferences(basePath, tempStatus);
      if (this.directoryStatus && (tempStatus.region !== this.directoryStatus.region || tempStatus.clientVersion !== this.directoryStatus.clientVersion)) {
        await this.checkPath(path, versions);
      }
    }
  }

  private async readPreferences(basePath: string, status: DirectoryStatus) {
    const regionRegex = new RegExp(/<active_server>(.*)<\/active_server>/g);
    try {
      const content = await readFile(pathJoin(basePath, 'preferences.xml'), 'utf8');
      const regionResult = regionRegex.exec(content);
      status.region = getRegionFromString(regionResult![1]);
    } catch (error) {
      logger.error({ err: error, basePath }, 'Error while reading preferences.xml in {basePath}');
    }
  }

  private async checkPath(path: string, versions: { [key: number]: GameVersion }) {
    const status = {} as DirectoryStatus;

    const childLogger = logger.child({
      path,
      method: 'CheckPath'
    });

    childLogger.trace('Check path started');

    try {
      if (path && await safeStat(path)) {
        childLogger.trace('Path exists');
        await this.readPreferences(path, status);
        const resFolder = await this.getResFolderPath(path, versions, status);
        if (!resFolder) {

          childLogger.error('Could not determine res folder');
          return;
        }
        childLogger.trace({ resFolder }, 'Found res folder');

        if (await this.readEngineConfig(resFolder, status)) {
          childLogger.trace({ preferencesPathBase: status.preferencesPathBase }, 'Read engine config');

          await this.readEngineConfig(pathJoin(resFolder + '_mods'), status);
          await this.setReplaysFolder(path, status);
          childLogger.trace({ replaysFolders: status.replaysFolders }, 'Found possible replay folders');
          status.replaysFoldersFound = status.replaysFolders.some(p => safeStat(p));
        }
      }
    } catch (error) {
      childLogger.error(error, 'Error during path check');
      this.updateStatus(null);
    } finally {
      this.updateStatus(status);
    }
  }

  private async getResFolderPath(basePath: string, versions: { [key: number]: GameVersion }, status?: DirectoryStatus | null) {
    if (!status) {
      status = this.directoryStatus;
    }

    if (!status) {
      logger.error('DirectoryStatus is not defined');
      return;
    }

    try {
      const gameVersion = versions[status.region];
      status.clientVersion = gameVersion.clientVersion;
      status.folderVersion = gameVersion.folderVersion;
      if (!status.clientVersion) {
        throw new Error('Couldn\'t determine clientVersion');
      }
      if (!status.folderVersion) {
        throw new Error('Couldn\'t determine folderVersion');
      }
    } catch (error) {
      logger.trace(error, 'Could not get game version from api. Falling back to bin folder versions');
      const binFilesString = (await readdir(pathJoin(basePath, 'bin'), 'utf8')) as string[];
      const binFilesSorted = binFilesString
        .filter(s => s.toLowerCase() !== 'clientrunner')
        .map(s => {
          try {
            const val = parseInt(s, 0);
            return isNaN(val) ? 0 : val;
          } catch {
            return 0;
          }
        })
        .sort((a, b) => b - a);
      const latest = binFilesSorted[0];
      status.folderVersion = latest.toString();
    }
    return pathJoin(basePath, 'bin', status.folderVersion, 'res');
  }

  private async readEngineConfig(resPath: string, status: DirectoryStatus) {
    const path = pathJoin(resPath, 'engine_config.xml');
    if (await safeStat(path)) {
      const content = await readFile(path, 'utf8');
      const parser = new XMLParser();
      const json = parser.parse(content);

      const engineConfig = json['engine_config.xml'];
      try {
        status.preferencesPathBase = engineConfig.preferences.pathBase;
      } catch (error) {
        logger.error({ err: error, resPath }, 'Error while reading preferences.pathBase in {resPath}');
        return false;
      }

      try {
        status.replaysPathBase = engineConfig.replays.pathBase;
      } catch (error) {
        logger.error({ err: error, resPath }, 'Error while reading replays.pathBase in {resPath}');
        return false;
      }

      try {
        status.replaysDirPath = engineConfig.replays.dirPath;
      } catch (error) {
        logger.error({ err: error, resPath }, 'Error while reading replays.dirPath in {resPath}');
        return false;
      }

      try {
        status.replaysVersioned = engineConfig.replays.versioned;
      } catch (error) {
        logger.error({ err: error, resPath }, 'Error while reading replays.versioned in {resPath}');
        return false;
      }

      return true;
    } else {
      logger.debug({ resPath }, 'No modded engine_config found at {resPath}');
      return false;
    }
  }

  private async setReplaysFolder(basePath: string, status: DirectoryStatus) {
    const settings = await this.windowManager.getConfig();
    if (settings.monitorConfig?.overwriteReplaysDirectory?.length! > 0) {
      status.replaysFolders = [settings.monitorConfig!.overwriteReplaysDirectory!];
    } else {
      if (status.replaysPathBase === 'CWD') {
        status.replaysFolders = [pathJoin(basePath, status.replaysDirPath)];
      } else if (status.replaysPathBase === 'EXE_PATH') {
        status.replaysFolders = [
          pathJoin(basePath, 'bin', status.folderVersion, 'bin32', status.replaysDirPath),
          pathJoin(basePath, 'bin', status.folderVersion, 'bin64', status.replaysDirPath)
        ];
      }

      if (status.replaysVersioned && status.clientVersion) {
        status.replaysFolders = status.replaysFolders.map(path => pathJoin(path, status.clientVersion));
      }
      status.replaysFolders = status.replaysFolders.map(path => pathNormalize(path));
    }
  }
}

function getRegionFromString(region: string) {
  if (region.includes('EU'))
    return Region.EU;
  if (region.includes('RU') || region.includes('CIS') || region.includes('&#208;&#154;'))
    return Region.RU;
  if (region.includes('ASIA'))
    return Region.APAC;
  if (region.includes('NA'))
    return Region.NA;

  return Region.NONE;
}

