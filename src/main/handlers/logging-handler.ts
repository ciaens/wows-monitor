import { LogLevel } from 'bunyan';
import { shell } from 'electron';
import { ElectronApiProxy } from '../electron-api-proxy';
import mainLogger, { logPath } from '../logging/setup-logging';

const logger = mainLogger.child({ logger: 'Renderer' });

export function handleLogging(apiProxy: ElectronApiProxy) {

  apiProxy.actions.log$.subscribe(logEvent => {
    const logMethod = getLogMethod(logEvent.level);
    logMethod({ ...logEvent.params, err: logEvent.error, source: logEvent.source }, ...logEvent.message);
  });

  apiProxy.actions.openLogsFolder$.subscribe(() => shell.openPath(logPath));

  logger.child({ logger: 'LoggingHandler' }).trace('Setup done');
}

function getLogMethod(logLevel: LogLevel): (obj: Object, ...params: any[]) => void {
  switch (logLevel) {
    case 'trace':
      return logger.trace.bind(logger);
    case 'debug':
      return logger.debug.bind(logger);
    case 'info':
      return logger.info.bind(logger);
    case 'warn':
      return logger.warn.bind(logger);
    case 'error':
      return logger.error.bind(logger);
    case 'fatal':
      return logger.fatal.bind(logger);
    default:
      return logger.fatal.bind(logger);
  }
}
