import { inject } from '@angular/core';
import type { LogLevel } from 'bunyan';
import { Logger, LOGGER_NAME } from '../interfaces/logger';

export class BrowserLogger implements Logger {

  private readonly name = inject(LOGGER_NAME);

  trace(error: Error, ...msg: any[]): void;
  trace(params: Object, ...msg: any[]): void;
  trace(...msg: any[]): void;
  trace(params?: Error | Object | any[], ...msg: any[]): void {
    this.log('trace', params, msg);
  }

  debug(error: Error, ...msg: any[]): void;
  debug(params: Object, ...msg: any[]): void;
  debug(...msg: any[]): void;
  debug(params?: Error | Object | any[], ...msg: any[]): void {
    this.log('debug', params, msg);
  }

  info(error: Error, ...msg: any[]): void;
  info(params: Object, ...msg: any[]): void;
  info(...msg: any[]): void;
  info(params?: Error | Object | any[], ...msg: any[]): void {
    this.log('info', params, msg);
  }

  warn(error: Error, ...msg: any[]): void;
  warn(params: Object, ...msg: any[]): void;
  warn(...msg: any[]): void;
  warn(params?: Error | Object | any[], ...msg: any[]): void {
    this.log('warn', params, msg);
  }

  error(error: Error, ...msg: any[]): void;
  error(params: Object, ...msg: any[]): void;
  error(...msg: any[]): void;
  error(params?: Error | Object | any[], ...msg: any[]): void {
    this.log('error', params, msg);
  }

  fatal(error: Error, ...msg: any[]): void;
  fatal(params: Object, ...msg: any[]): void;
  fatal(...msg: any[]): void;
  fatal(params?: Error | Object | any[], ...msg: any[]): void {
    this.log('fatal', params, msg);
  }

  private log(level: LogLevel, params?: Error | Object | any[], msg: any[] = []) {

    const logMethod = getLogMethod(level);

    if (params instanceof Error) {
      logMethod(this.name, ...[...msg, params]);
    } else if (params && params['error']) {
      logMethod(this.name, ...[...msg, params['error']]);
    } else if (typeof params === 'object') {
      logMethod(this.name, ...[...msg, params]);
    } else if (Array.isArray(params)) {
      // @ts-ignore
      logMethod(this.name, ...params);
    } else {
      logMethod(this.name, params);
    }
  }

}

function getLogMethod(logLevel: LogLevel): typeof console.log {
  switch (logLevel) {
    case 'trace':
      return console.debug.bind(console);
    case 'debug':
      return console.debug.bind(console);
    case 'info':
      return console.info.bind(console);
    case 'warn':
      return console.warn.bind(console);
    default:
      return console.error.bind(console);
  }
}
