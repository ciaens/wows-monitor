import { type BrowserWindow, ipcMain } from 'electron';
import { Observable, OperatorFunction, share, Subject, takeUntil } from 'rxjs';
import { map } from 'rxjs/operators';
import type { ActionChannels, ActionParams, ElectronApi, EventChannels, EventParams, FunctionChannels } from '../preload/preload';

function flatten<T extends any[], X extends T[0]>(): OperatorFunction<T, X> {
  return (source$: Observable<T>) => source$.pipe(map(([input]) => input as X));
}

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
    log$: this.createActionObservable('log'),
    openExternalLink$: this.createActionObservable('openExternalLink'),
    copyToClipboard$: this.createActionObservable('copyToClipboard'),
    openLogsFolder$: this.createActionObservable('openLogsFolder'),
    directoryChanged$: this.createActionObservable('directoryChanged')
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
      }).pipe(flatten(), share({ resetOnError: true }), takeUntil(this.windowClosed$));
  }
}
