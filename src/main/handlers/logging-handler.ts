import { LogLevel } from 'bunyan';
import { ElectronApiProxy } from '../electron-api-proxy';
import mainLogger from '../logging/setup-logging';

const logger = mainLogger.child({ logger: 'Renderer' });

export function handleLogging(apiProxy: ElectronApiProxy) {
  apiProxy.actions.log$.subscribe(([logEvent]) => {
    const logMethod = getLogMethod(logEvent.level);
    logMethod({ ...logEvent.params, err: logEvent.error, source: logEvent.source }, logEvent.message);
  });

  logger.child({ logger: 'LoggingHandler' }).trace('Setup done');
}

function getLogMethod(logLevel: LogLevel): (obj: Object, ...params: any[]) => void {
  switch (logLevel) {
    case 'trace':
      return logger.trace;
    case 'debug':
      return logger.debug;
    case 'info':
      return logger.info;
    case 'warn':
      return logger.warn;
    case 'error':
      return logger.error;
    case 'fatal':
      return logger.fatal;
    default:
      return logger.fatal;
  }
}
