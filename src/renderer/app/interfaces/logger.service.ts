import { InjectionToken } from '@angular/core';

export const LoggerServiceToken = new InjectionToken('logger-service');

export interface LoggerService {
  debug(...args: any[]): void;
  warn(...args: any[]): void;
  error(...args: any[]): void;
}
