import { inject, Injectable } from '@angular/core';
import type { LogLevel } from 'bunyan';
import { ELECTRON_API } from '../interfaces/electron-api.interface';
import { Logger, LOGGER_NAME } from '../interfaces/logger';

@Injectable()
export class ElectronLogger implements Logger {

  private readonly name = inject(LOGGER_NAME);
  private readonly electronApi = inject(ELECTRON_API);

  trace(error: Error, ...msg: any[]): void;
  trace(params: Object, ...msg: any[]): void;
  trace(...msg: any[]): void;
  trace(params?: Error | Object | any[], ...msg: any[]): void {
    this.log('trace', params, ...msg);
  }

  debug(error: Error, ...msg: any[]): void;
  debug(params: Object, ...msg: any[]): void;
  debug(...msg: any[]): void;
  debug(params?: Error | Object | any[], ...msg: any[]): void {
    this.log('debug', params, ...msg);
  }

  info(error: Error, ...msg: any[]): void;
  info(params: Object, ...msg: any[]): void;
  info(...msg: any[]): void;
  info(params?: Error | Object | any[], ...msg: any[]): void {
    this.log('info', params, ...msg);
  }

  warn(error: Error, ...msg: any[]): void;
  warn(params: Object, ...msg: any[]): void;
  warn(...msg: any[]): void;
  warn(params?: Error | Object | any[], ...msg: any[]): void {
    this.log('warn', params, ...msg);
  }

  error(error: Error, ...msg: any[]): void;
  error(params: Object, ...msg: any[]): void;
  error(...msg: any[]): void;
  error(params?: Error | Object | any[], ...msg: any[]): void {
    this.log('error', params, ...msg);
  }

  fatal(error: Error, ...msg: any[]): void;
  fatal(params: Object, ...msg: any[]): void;
  fatal(...msg: any[]): void;
  fatal(params?: Error | Object | any[], ...msg: any[]): void {
    this.log('fatal', params, ...msg);
  }

  private log(level: LogLevel, params?: Error | Object | any[], msg: any[] = []) {
    if (params instanceof Error) {
      this.electronApi.actions.log({
        level,
        error: params,
        message: msg,
        source: this.name
      });
    } else if (typeof params === 'object') {
      this.electronApi.actions.log({
        level,
        params,
        message: msg,
        source: this.name
      });
    } else if (Array.isArray(params)) {
      this.electronApi.actions.log({
        level,
        message: (params as any[]),
        source: this.name
      });
    } else {
      this.electronApi.actions.log({
        level,
        source: this.name,
        message: [params]
      });
    }
  }
}
