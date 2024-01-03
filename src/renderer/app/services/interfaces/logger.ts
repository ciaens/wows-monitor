import { inject, InjectionToken, Injector, INJECTOR, Type, ValueProvider } from '@angular/core';

export const LOGGER = new InjectionToken<Logger>('LOGGER');
export const LOGGER_TYPE = new InjectionToken<Type<Logger>>('LOGGER_TYPE');
export const LOGGER_NAME = new InjectionToken<string>('LOGGER_NAME');

export interface Logger {

  trace(error: Error, ...msg: any[]): void;

  trace(params: Object, ...msg: any[]): void;

  trace(...msg: any[]): void;

  debug(error: Error, ...msg: any[]): void;

  debug(params: Object, ...msg: any[]): void;

  debug(...msg: any[]): void;

  info(error: Error, ...msg: any[]): void;

  info(params: Object, ...msg: any[]): void;

  info(...msg: any[]): void;

  warn(error: Error, ...msg: any[]): void;

  warn(params: Object, ...msg: any[]): void;

  warn(...msg: any[]): void;

  error(error: Error, ...msg: any[]): void;

  error(params: Object, ...msg: any[]): void;

  error(...msg: any[]): void;

  fatal(error: Error, ...msg: any[]): void;

  fatal(params: Object, ...msg: any[]): void;

  fatal(...msg: any[]): void;
}

export function provideLoggerType(logger: Type<Logger>): ValueProvider {
  return { provide: LOGGER_TYPE, useValue: logger };
}

export function injectLogger(name: string): Logger {
  const type = inject(LOGGER_TYPE);
  const parent = inject(INJECTOR);

  const injector = Injector.create({
    parent,
    providers: [
      { provide: LOGGER_NAME, useValue: name },
      { provide: LOGGER, useClass: type }
    ]
  });

  return injector.get(LOGGER);
}
