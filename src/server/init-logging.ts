import { createLogger, stdSerializers, Stream as BunyanStream } from 'bunyan';
import { Express } from 'express';
import { CONFIGURATION_KEY, LOGGER_KEY } from './app-setting-keys';
import { getAppSetting, setAppSetting } from './app-settings';
import { Configuration } from './configuration';
import { ConsoleStream } from './console-logger';
import { environment } from './environment';

export function initLogging(app: Express) {
  const configuration = getAppSetting<Configuration>(app, CONFIGURATION_KEY);

  const loggingConfiguration = configuration.logging ?? {};

  const consoleConfiguration = loggingConfiguration.console;

  const streams: BunyanStream[] = [
    {
      type: 'raw',
      name: 'Console',
      stream: new ConsoleStream(),
      level: consoleConfiguration?.level ?? 'trace'
    }
  ];

  const logger = createLogger({
    name: 'application-logger',
    streams,
    serializers: stdSerializers
  }).child({
    _application: loggingConfiguration.seq?.application,
    _category: loggingConfiguration.seq?.category,
    _service: loggingConfiguration.seq?.service,
    _environment: environment
  });

  setAppSetting(app, LOGGER_KEY, logger);
}
