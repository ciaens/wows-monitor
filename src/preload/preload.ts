import { contextBridge, ipcRenderer } from 'electron';
import { type ProgressInfo, type UpdateDownloadedEvent } from 'electron-updater';
import { type WindowState } from '../main/window-state-manager';

const electronApi = {
  actions: {
    setPosition: (state: WindowState) => ipcRenderer.send('setPosition', state),
    checkForUpdate: () => ipcRenderer.send('checkForUpdate'),
    quitAndInstall: () => ipcRenderer.send('quitAndInstall')
  },
  functions: {
    getTranslation: (lang: string) => ipcRenderer.invoke('getTranslation', lang) as Promise<Object>
  },
  events: {
    updateNotAvailable: (listener: () => void) => ipcRenderer.on('updateNotAvailable', () => listener()),
    checkingForUpdate: (listener: () => void) => ipcRenderer.on('checkingForUpdate', () => listener()),
    updateAvailable: (listener: () => void) => ipcRenderer.on('updateAvailable', () => listener()),
    updateError: (listener: (error: Error) => void) => ipcRenderer.on('updateError', (_, error) => listener(error)),
    downloadProgress: (listener: (progress: ProgressInfo) => void) => ipcRenderer.on('downloadProgress', (_, progress) => listener(progress)),
    updateDownloaded: (listener: (event: UpdateDownloadedEvent) => void) => ipcRenderer.on('updateDownloaded', (_, event) => listener(event))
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
