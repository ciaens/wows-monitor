import { type BrowserWindow, ipcMain } from 'electron';
import { Observable, share, Subject, takeUntil } from 'rxjs';
import type { ActionChannels, ActionParams, ElectronApi, EventChannels, EventParams, FunctionChannels } from '../preload/preload';


export class ElectronApiProxy {

  private windowClosed$ = new Subject();

  actions = {
    setPosition$: this.createActionObservable('setPosition'),
    checkForUpdate$: this.createActionObservable('checkForUpdate'),
    quitAndInstall$: this.createActionObservable('quitAndInstall'),
    takeScreenshot$: this.createActionObservable('takeScreenshot'),
    minimizeWindow$: this.createActionObservable('minimizeWindow'),
    maximizeWindow$: this.createActionObservable('maximizeWindow'),
    restoreWindow$: this.createActionObservable('restoreWindow'),
    closeWindow$: this.createActionObservable('closeWindow'),
    log$: this.createActionObservable('log')
  }

  constructor(private window: BrowserWindow) {
    window.on('closed', () => this.windowClosed$.next(null));
  }

  handleFunction<TChannel extends FunctionChannels>(channel: TChannel, listener: ElectronApi['functions'][TChannel]) {
    // @ts-ignore
    ipcMain.handle(channel, (event, ...args) => listener(...args));
  }

  sendEvent<TChannel extends EventChannels>(channel: TChannel, ...args: EventParams<TChannel>) {
    this.window.webContents.send(channel, ...args);
  }

  private createActionObservable<TChannel extends ActionChannels>(channel: TChannel) {
    return new Observable<ActionParams<TChannel>>(
      subscriber => {
        ipcMain.on(channel, (_, ...args) => subscriber.next(args as ActionParams<TChannel>));
      }).pipe(share({ resetOnError: true }), takeUntil(this.windowClosed$));
  }
}
