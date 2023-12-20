import { app, BrowserWindow, type HandlerDetails, Menu, Tray, type WebContents } from 'electron';
import { Subject } from 'rxjs';
import { type AppConfig } from '../renderer/app/generated/models/app-config';
import { isDevelopment, isWindows } from './consts';
import { ElectronApiProxy } from './electron-api-proxy';
import mainLogger from './logging/setup-logging';
import paths from './paths';
import { WindowStateManager } from './window-state-manager';

const logger = mainLogger.child({
  logger: 'WindowManager'
});

export class WindowManager {

  private mainWindow?: BrowserWindow;
  private tray?: Tray;
  private stateManager = new WindowStateManager();
  private isQuitting = false;
  private windowOpenedSubject = new Subject<any>();

  get window(): BrowserWindow {
    if (!this.mainWindow)
      throw new Error('Window has not been created');

    return this.mainWindow;
  }

  get windowOpened$() {
    return this.windowOpenedSubject.asObservable();
  }

  async createWindow(): Promise<ElectronApiProxy> {
    await this.stateManager.initialize();
    const state = this.stateManager.getState();

    const iconPath = paths.icon(isWindows ? 'ico' : 'png');

    this.mainWindow = new BrowserWindow({
      x: state.x,
      y: state.y,
      width: state.width,
      height: state.height,
      minWidth: 650,
      frame: !isWindows,
      icon: iconPath,
      webPreferences: {
        preload: paths.preloadJs,
        contextIsolation: true,
        allowRunningInsecureContent: false
      }
    });

    const proxy = new ElectronApiProxy(this.mainWindow);

    this.mainWindow.setSize(state.width, state.height);

    if (state.maximized)
      this.mainWindow.maximize();

    this.mainWindow.setMenu(null);

    this.setupTrayMenu(iconPath);

    this.registerHandlers(proxy);

    logger.debug('Window created');

    return proxy;
  }

  async openWindow() {
    await this.window.loadURL(paths.html);
    this.window.show();

    this.windowOpenedSubject.next(null);

    if (isDevelopment)
      this.window.webContents.openDevTools();
  }

  async getConfig(): Promise<AppConfig> {
    return getConfigFromLocalStorage(this.window);
  }

  private setupTrayMenu(path: string) {
    this.tray = new Tray(path);
    const menu = Menu.buildFromTemplate([
      { label: 'Open', click: () => this.window.show() },
      {
        label: 'Set Position', click: () => {
          //TODO
          // window.webContents.send('setPosition', windowStateManager.getCurrentState(win, isWindows));
        }
      },
      {
        label: 'Close', click: () => {
          this.isQuitting = true;
          app.quit();
        }
      }
    ]);
    this.tray.setContextMenu(menu);
    this.tray.addListener('click', () => this.window.show());
  }

  private registerHandlers(proxy: ElectronApiProxy) {
    this.window.webContents.on('did-create-window', (childWindow) => childWindow.removeMenu());
    this.window.webContents.setWindowOpenHandler(windowOpenHandler);

    proxy.handleFunction('getWindowState', async () => {
      return {
        maximizable: this.window.maximizable,
        isMaximized: this.window.isMaximized(),
        minimizable: this.window.minimizable,
        closable: this.window.closable
      };
    });

    proxy.actions.minimizeWindow$.subscribe(() => this.window.minimize());
    proxy.actions.maximizeWindow$.subscribe(() => this.window.minimize());
    proxy.actions.restoreWindow$.subscribe(() => this.window.minimize());
    proxy.actions.closeWindow$.subscribe(() => this.window.minimize());

    this.window
      .on('show', () => proxy.sendEvent('windowShowed'))
      .on('maximize', () => proxy.sendEvent('windowMaximized'))
      .on('unmaximize', () => proxy.sendEvent('windowUnmaximized'))
      .on('minimize', () => proxy.sendEvent('windowMinimized'))
      .on('restore', () => proxy.sendEvent('windowRestored'))
      .on('resized', () => proxy.sendEvent('windowResized'))
      .on('move', () => proxy.sendEvent('windowMoved'));

    proxy.actions.setPosition$.subscribe(([state]) => {
      if (this.window.isMaximized())
        return;

      this.window.setSize(state.width, state.height, false);
      this.window.setPosition(state.x, state.y, false);
    });

    this.window.on('close', (event) => {
      if (!this.isQuitting) {
        event.preventDefault();
        this.closeApp().then();
      }

      return false;
    });

    this.window.on('closed', () => {
      this.tray?.destroy();
      this.tray = undefined;
      this.mainWindow = undefined;
    });

    app.on('window-all-closed', () => app.quit());
  }

  private async closeApp() {
    try {
      const config = await getConfigFromLocalStorage(this.window);
      const closeToTray = config?.monitorConfig?.closeToTray;
      if (closeToTray && !this.isQuitting) {
        this.window.hide();
      } else {
        this.isQuitting = true;
        let children = this.window.getChildWindows();
        for (let child of children) {
          child.close();
        }

        await this.stateManager.saveState(this.window, isWindows);
        this.window.close();
      }
    } catch (error) {
      logger.error(error, 'Error when loading config from local storage and trying to close app');
    }
  }
}

function windowOpenHandler(details: HandlerDetails): ReturnType<Parameters<WebContents['setWindowOpenHandler']>[0]> {
  let featuresObj: any = {};
  const features = !details.features
    ? []
    : details.features.split(',').map(f => f.split('='));

  for (const f of features) {
    featuresObj[f[0]] = f[1];
  }

  return {
    action: 'allow',
    overrideBrowserWindowOptions: {
      x: undefined,
      y: undefined,
      width: parseInt(featuresObj.width),
      height: parseInt(featuresObj.height),
      minWidth: parseInt(featuresObj.width),
      center: true,
      webPreferences: {
        sandbox: true,
        contextIsolation: false
      }
    }
  };
}

function getConfigFromLocalStorage(window: BrowserWindow): Promise<AppConfig> {
  return new Promise((resolve, reject) => {
    window.webContents
      .executeJavaScript('localStorage.getItem("config")', true)
      .then((result: string) => {
        resolve(JSON.parse(result) as AppConfig);
      })
      .catch(r => {
        reject(r);
      });
  });
}
