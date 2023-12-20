import { BrowserWindow, ipcMain } from 'electron';
import { Observable, share } from 'rxjs';
import type {
  ElectronApi,
  EventChannels,
  EventParams,
  ActionChannels,
  ActionParams,
  FunctionChannels,
} from '../preload/preload';


function createActionObservable(channel: ActionChannels) {
  return new Observable<ActionParams<typeof channel>>(
    subscriber => {
      ipcMain.on(channel, (_, ...args) => subscriber.next(args as ActionParams<typeof channel>));
    }).pipe(share({ resetOnError: true }));
}

export class ElectronApiProxy {

  actions = {
    setPosition$: createActionObservable('setPosition'),
    checkForUpdate$: createActionObservable('checkForUpdate'),
    quitAndInstall$: createActionObservable('quitAndInstall'),
  }

  constructor(private window: BrowserWindow) {

  }

  handleFunction<TChannel extends FunctionChannels>(channel: TChannel, listener: ElectronApi['functions'][TChannel]) {
    // @ts-ignore
    ipcMain.handle(channel, (event, ...args) => listener(...args));
  }

  sendEvent<TChannel extends EventChannels>(channel: TChannel, ...args: EventParams<TChannel>) {
    this.window.webContents.send(channel, ...args);
  }
}
