import { contextBridge, ipcRenderer } from 'electron';

const electronApi = {
  actions: {
    // send: (test: string) => ipcRenderer.send('send', test),
    // send2: (test: string, num: number) => ipcRenderer.send('send', test)
  },
  functions: {
    getTranslation: (lang: string) => ipcRenderer.invoke('getTranslation', lang) as Promise<Object>,
    // anotherMethod: (id: number, name: string) => ipcRenderer.invoke('anotherMethod', id, name) as Promise<number>,
  },
  events: {
    // fromMain: (listener: (v: string) => void) => ipcRenderer.on('fromMain', (e, v) => listener(v)),
    // fromMain2: (listener: (v: string, n: number) => void) => ipcRenderer.on('fromMain2', (e, v, n) => listener(v, n))
  }
};

contextBridge.exposeInMainWorld('electronApi', electronApi);

export type ElectronApi = typeof electronApi;
export type ActionChannels = keyof ElectronApi['actions'];
export type FunctionChannels = keyof ElectronApi['functions'];
export type EventChannels = keyof ElectronApi['events'];
export type ActionParams<T extends ActionChannels> = Parameters<ElectronApi['actions'][T]>;
// export type EventParams<T extends EventChannels> = Parameters<Parameters<ElectronApi['events'][T]>[0]>;
export type FunctionParams<T extends FunctionChannels> = Parameters<ElectronApi['functions'][T]>;
export type FunctionReturnTypes<T extends FunctionChannels> = ReturnType<ElectronApi['functions'][T]>;
