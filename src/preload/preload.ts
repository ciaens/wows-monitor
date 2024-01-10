import { contextBridge, ipcRenderer, type OpenDialogOptions, type OpenDialogReturnValue } from 'electron';
import { type ProgressInfo, type UpdateDownloadedEvent, type UpdateInfo } from 'electron-updater';
import { type ArenaInfo } from '../renderer/app/generated/models/arena-info';
import { type GameVersion } from '../renderer/app/generated/models/game-version';
import { type CurrentWindowState } from './models/current-window-state';
import { type DirectoryStatus } from './models/directory-status';
import { type LogEvent } from './models/log-event';
import { type ScreenshotArgs } from './models/screenshot-args';
import { type WindowState } from './models/window-state';

const electronApi = {
  actions: {
    restart: () => ipcRenderer.send('restart'),
    setPosition: (state: WindowState) => ipcRenderer.send('setPosition', state),
    checkForUpdate: () => ipcRenderer.send('checkForUpdate'),
    quitAndInstall: () => ipcRenderer.send('quitAndInstall'),
    takeScreenshot: (args: ScreenshotArgs) => ipcRenderer.send('takeScreenshot', args),
    minimizeWindow: () => ipcRenderer.send('minimizeWindow'),
    maximizeWindow: () => ipcRenderer.send('maximizeWindow'),
    restoreWindow: () => ipcRenderer.send('restoreWindow'),
    closeWindow: () => ipcRenderer.send('closeWindow'),
    log: (logEvent: LogEvent) => ipcRenderer.send('log', logEvent),
    openExternalLink: (href: string) => ipcRenderer.send('openExternalLink', href),
    copyToClipboard: (text: string) => ipcRenderer.send('copyToClipboard', text),
    openLogsFolder: () => ipcRenderer.send('openLogsFolder'),
    directoryChanged: (params: {
      path: string,
      versions: { [p: number]: GameVersion }
    }) => ipcRenderer.send('directoryChanged', params)
  },
  functions: {
    getEnvState: () => ipcRenderer.invoke('getEnvState') as Promise<{isWindows: boolean, isPortable: boolean}>,
    getTranslation: (lang: string) => ipcRenderer.invoke('getTranslation', lang) as Promise<Object>,
    getWindowState: () => ipcRenderer.invoke('getWindowState') as Promise<CurrentWindowState>,
    openFileDialog: (options: OpenDialogOptions) => ipcRenderer.invoke('openFileDialog', options) as Promise<OpenDialogReturnValue>,
    getDeviceId: () => ipcRenderer.invoke('getDeviceId') as Promise<string>,
    createQrCode: (token: string) => ipcRenderer.invoke('createQrCode', token) as Promise<string>
  },
  events: {
    updateNotAvailable: (listener: (info?: UpdateInfo | null) => void) => ipcRenderer.on('updateNotAvailable', (_, info) => listener(info)),
    checkingForUpdate: (listener: () => void) => ipcRenderer.on('checkingForUpdate', () => listener()),
    updateAvailable: (listener: (info: UpdateInfo) => void) => ipcRenderer.on('updateAvailable', (_, info) => listener(info)),
    updateError: (listener: (error: Error) => void) => ipcRenderer.on('updateError', (_, error) => listener(error)),
    downloadProgress: (listener: (progress: ProgressInfo) => void) => ipcRenderer.on('downloadProgress', (_, progress) => listener(progress)),
    updateDownloaded: (listener: (event: UpdateDownloadedEvent) => void) => ipcRenderer.on('updateDownloaded', (_, event) => listener(event)),
    windowShowed: (listener: () => void) => ipcRenderer.on('windowShowed', () => listener()),
    windowMaximized: (listener: () => void) => ipcRenderer.on('windowMaximized', () => listener()),
    windowUnmaximized: (listener: () => void) => ipcRenderer.on('windowUnmaximized', () => listener()),
    windowMinimized: (listener: () => void) => ipcRenderer.on('windowMinimized', () => listener()),
    windowRestored: (listener: () => void) => ipcRenderer.on('windowRestored', () => listener()),
    windowResized: (listener: () => void) => ipcRenderer.on('windowResized', () => listener()),
    windowMoved: (listener: () => void) => ipcRenderer.on('windowMoved', () => listener()),
    setPosition: (listener: (state: WindowState) => void) => ipcRenderer.on('setPosition', (_, state) => listener(state)),
    directoryStatus: (listener: (status: DirectoryStatus | null | undefined) => void) => ipcRenderer.on('directoryStatus', (_, status) => listener(status)),
    infoFileUpdated: (listener: (info: ArenaInfo) => void) => ipcRenderer.on('infoFileUpdated', (_, info) => listener(info))
  }
};

contextBridge.exposeInMainWorld('electronApi', electronApi);

export type ElectronApi = typeof electronApi;
export type ActionChannels = keyof ElectronApi['actions'];
export type FunctionChannels = keyof ElectronApi['functions'];
export type EventChannels = keyof ElectronApi['events'];
export type ActionParams<T extends ActionChannels> = Parameters<ElectronApi['actions'][T]>;
export type EventParams<T extends EventChannels> = Parameters<Parameters<ElectronApi['events'][T]>[0]>;
export type FunctionParams<T extends FunctionChannels> = Parameters<ElectronApi['functions'][T]>;
export type FunctionReturnTypes<T extends FunctionChannels> = ReturnType<ElectronApi['functions'][T]>;
