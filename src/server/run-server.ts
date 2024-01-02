import express, { Express } from 'express';
import { initConfiguration } from './configuration';
import { environment } from './environment';
import { initLogging } from './init-logging';

function ignoreTLSUnauthorized() {
  const originalEmitWarning = process.emitWarning;
  process.emitWarning = (warning: any, options: any) => {
    if (warning && warning.includes && warning.includes('NODE_TLS_REJECT_UNAUTHORIZED')) {
      return;
    }
    return originalEmitWarning.call(process, warning, options);
  };

  process.env['NODE_TLS_REJECT_UNAUTHORIZED'] = '0';
}

export function runServer(configure: (app: Express) => void) {
  ignoreTLSUnauthorized();

  const port = process.env['PORT'] || 9999;

  console.info('Environment', environment);

  const app = express();
  app.disable('x-powered-by');
  initConfiguration(app);
  initLogging(app);

  configure(app);

  app.listen(port, () => {
    console.info('Express', `Listening on port ${port}`);
  });
}
