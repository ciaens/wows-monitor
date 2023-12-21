import { app, BrowserWindow, screen } from 'electron';
import { existsSync } from 'fs';
import { join } from 'path';
import { isWindows } from './consts';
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

  constructor() {
  }

  async initialize(): Promise<WindowState> {
    this.path = join(app.getPath('userData'), 'windowstate.json');
    let state: WindowState;
    try {

      if(existsSync(this.path))
      {
        state = await readJson<WindowState>(this.path);
        logger.debug({ state }, 'Loaded window state from file');
        return state;
      }
    } catch (error) {
      logger.warn(error, 'Error when reading window state');
    }

    const display = screen.getPrimaryDisplay();
    state = {
      x: display.bounds.x,
      y: display.bounds.y,
      width: display.bounds.width,
      height: display.bounds.height,
      maximized: true
    };
    logger.debug({ state }, 'Loaded window state from display defaults');

    return state;
  }

  async saveState(window: BrowserWindow) {
    const state = this.getCurrentState(window);
    logger.debug({ state }, 'Saving window state');
    await writeJson(this.path, state);
  }

  getCurrentState(window: BrowserWindow) {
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
