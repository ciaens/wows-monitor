import { app, BrowserWindow, screen } from 'electron';
import { join } from 'path';
import {existsSync} from 'fs';
import { readJson, writeJson } from './helper-functions/file-helpers';
import mainLogger from './logging/setup-logging';

const logger = mainLogger.child({
  logger: 'WindowStateManager'
});

export interface WindowState {
  x: number;
  y: number;
  width: number;
  height: number;
  maximized: boolean;
}

export class WindowStateManager {

  private path = join(app.getPath('userData'), 'windowstate.json');
  private state?: WindowState;

  public getState() {
    if(!this.state)
      throw new Error('State has not been initialized');

    return this.state;
  }

  constructor() {
  }

  async initialize() {
    this.path = join(app.getPath('userData'), 'windowstate.json');
    try {

      if(existsSync(this.path))
      {
        this.state = await readJson<WindowState>(this.path);
        logger.debug({ state: this.state }, 'Loaded window state from file');
        return;
      }
    } catch (error) {
      logger.warn(error, 'Error when reading window state');
    }

    const display = screen.getPrimaryDisplay();
    this.state = {
      x: display.bounds.x,
      y: display.bounds.y,
      width: display.bounds.width,
      height: display.bounds.height,
      maximized: true
    };
    logger.debug({ state: this.state }, 'Loaded window state from display defaults');
  }

  async saveState(window: BrowserWindow, isWindows: boolean) {
    const state = this.getCurrentState(window, isWindows);
    logger.debug({ state }, 'Saving window state');
    await writeJson(this.path, state);
  }

  private getCurrentState(window: BrowserWindow, isWindows: boolean) {
    const bounds = window.getBounds();
    let [x, y] = [bounds.x, bounds.y];
    const [width, height] = [bounds.width, bounds.height];
    const maximized = window.isMaximized();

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
