import { Component, HostBinding, Inject, NgZone } from '@angular/core';
import { ConfigtoolConfig } from '@generated/models/configtool-config';
import { DirectoryService, DirectoryServiceToken } from '@interfaces/directory.service';
import { ElectronService, ElectronServiceToken } from '@interfaces/electron.service';
import { SettingsService } from '@services/settings.service';
import { XMLBuilder, XMLParser } from 'fast-xml-parser';
import { join as pathJoin } from 'path';

@Component({
  templateUrl: './configtool.component.html'
})
export class ConfigtoolComponent {

  @HostBinding('class.configtool')
  public classConfigtool = true;

  lines: ConsoleLine[] = [];
  showDescription = false;

  constructor(
    private ngZone: NgZone,
    @Inject(ElectronServiceToken) private electronService: ElectronService,
    public settingsService: SettingsService,
    @Inject(DirectoryServiceToken) private directoryService: DirectoryService) {

  }

  async start() {
    this.lines = [];
    const combinedPaths = [...this.settingsService.form.configtoolConfig.clientPaths.value];
    combinedPaths.unshift(this.settingsService.form.selectedDirectory.value!);

    for (let i = 0; i < combinedPaths.length; i++) {
      const path = combinedPaths[i];
      if (path === '') {
        continue;
      }

      this.writeWarn(i === 0 ? 'Processing main client' : `Processing client ${i}`);

      let resPath = pathJoin(path, 'res');
      //if (this.directoryService.currentStatus.steamVersion) {
      resPath = await this.directoryService.getResFolderPath(path);
      //}
      await this.setValues(pathJoin(resPath, 'engine_config.xml'),
        this.settingsService.form.configtoolConfig.value);
      await this.setValues(pathJoin(resPath + '_mods', 'engine_config.xml'),
        this.settingsService.form.configtoolConfig.value, true);
    }
  }

  async removePath(i: number) {
    const path = this.settingsService.form.configtoolConfig.clientPaths.value[i];
    if (path == this.settingsService.form.selectedDirectory.value) {
      this.settingsService.form.selectedDirectory.setValue(this.settingsService.form.mainClient.value);
    }
    this.settingsService.form.configtoolConfig.clientPaths.value.splice(i, 1);
    this.settingsService.form.configtoolConfig.clientPaths.updateValueAndValidity({ emitEvent: true });
  }

  async selectPath(i: number) {
    const path = this.settingsService.form.configtoolConfig.clientPaths.value[i];
    const odr = await this.electronService.showOpenDialog({
      defaultPath: path != '' ? path : undefined,
      properties: ['openDirectory']
    });
    if (odr && odr.filePaths && odr.filePaths.length > 0) {
      this.ngZone.run(() => this.settingsService.form.configtoolConfig.clientPaths.value[i] = odr.filePaths[0]);
    }
    this.settingsService.form.configtoolConfig.clientPaths.updateValueAndValidity({ emitEvent: true });
  }

  private async setValues(path: string, config: ConfigtoolConfig, resMods: boolean = false) {
    if (!(await this.existsStat(path))) {
      resMods ? this.writeWarn(`Config override not found in ${path}`)
        : this.writeWarn(`Couldn't find config in ${path}`);
      return;
    }
    try {
      const fileContents = await this.electronService.fs.readFile(path, { encoding: 'utf8' });
      const version = this.directoryService.currentStatus.clientVersion;
      const backupPath = path.replace('engine_config.xml', `engine_config_backup${version}.xml`);
      if (!(await this.existsStat(backupPath))) {
        await this.electronService.fs.writeFile(backupPath, fileContents);
      }


      this.writeInfo(`Config backup ${path.replace('engine_config.xml', 'engine_config_backup.xml')} saved`);

      const parser = new XMLParser();
      const json = parser.parse(fileContents);

      // json['engine_config.xml'].renderer.maxFrameRate = config.maxFrameRate;
      if (config.cacheEffectsEnabled) {
        json['engine_config.xml'].renderer.cacheEffects = config.cacheEffects;
      }
      if (config.streamCacheSizeKBEnabled) {
        json['engine_config.xml'].animation.streamCacheSizeKB = config.streamCacheSizeKB;
      }
      if (config.maxReplaysToSaveEnabled) {
        json['engine_config.xml'].replays.maxReplaysToSave = config.maxReplaysToSave;
      }
      if (config.versionedReplaysEnabled) {
        json['engine_config.xml'].replays.versioned = config.versionedReplays;
      }
      const builder = new XMLBuilder({ indentBy: '  ', format: true });
      await this.electronService.fs.writeFile(path, builder.build(json));
      this.writeInfo(`Config ${path} saved.`);
    } catch (err: any) {
      this.writeError(`Couldn't read/write file ${path}`);
      this.writeError(err?.message.replace('TypeError: ', '').replace(' of undefined', ''));
    }
  }

  private writeInfo(msg: string) {
    this.lines.push({ severity: 'info', text: msg });
  }

  private writeError(msg: string) {
    this.lines.push({ severity: 'error', text: msg });
  }

  private writeWarn(msg: string) {
    this.lines.push({ severity: 'warn', text: msg });
  }

  private async existsStat(path: string) {
    try {
      return await this.electronService.fs.stat(path);
    } catch {
      return null;
    }
  }
}

export interface ConsoleLine {
  severity: 'info' | 'error' | 'warn';
  text: string;
}
