import { App, BrowserWindow, screen } from 'electron';
import * as logger from 'electron-log';
import { readFile, writeFile } from 'fs/promises';
import { join } from 'path';

export interface WindowState {
  x: number;
  y: number;
  width: number;
  height: number;
  maximized: boolean;
}

export class WindowStateManager {

  private path: string;
  private _state: WindowState;

  public get state() {
    return this._state;
  }

  constructor() {
  }

  public async init(app: App) {
    this.path = join(app.getPath('userData'), 'windowstate.json');
    try {
      const file = await readFile(this.path, 'utf-8');
      this._state = JSON.parse(file) as WindowState;
      logger.debug('Loading WindowState', JSON.stringify(this._state));
    } catch (error) {
      logger.error('Error when reading window state', error);
      const display = screen.getPrimaryDisplay();
      this._state = {
        x: display.bounds.x,
        y: display.bounds.y,
        width: display.bounds.width,
        height: display.bounds.height,
        maximized: true
      };
    }
  }

  async saveState(window: BrowserWindow, isWindows: boolean) {
    const state = this.getCurrentState(window, isWindows);
    logger.debug('Saving WindowState', JSON.stringify(state));
    await writeFile(this.path, JSON.stringify(state), { encoding: 'utf-8', flag: 'w' });
  }

  getCurrentState(window: Electron.CrossProcessExports.BrowserWindow, isWindows: boolean) {
    const bounds = window.getBounds();
    let [x, y] = [bounds.x, bounds.y];
    const [width, height] = [bounds.width, bounds.height];
    const maximized = window.isMaximized();
    // const matchScreen = screen.getDisplayNearestPoint({ x: x, y: y });

    // if (!(x > matchScreen.bounds.x && x < matchScreen.size.width) || !(y > matchScreen.bounds.y && y < matchScreen.size.height)) {
    //   x = matchScreen.bounds.x;
    //   y = matchScreen.bounds.y;
    // }

    const state: WindowState = { x, y, width, height, maximized };
    if (maximized && isWindows) {
      state.x += 8;
      state.y += 8;
      state.width -= 16;
      state.height -= 16;
    }
    return state;
  }
}
