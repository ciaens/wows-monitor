import { createLogger, Stream as BunyanStream } from 'bunyan';
import { app } from 'electron';
import path from 'path';

import { isDevelopment } from './helper-functions/functions';

const streams: BunyanStream[] = isDevelopment()
  ? [
    {
      level: 'debug',
      stream: process.stdout
    },
    {
      level: 'warn',
      path: path.resolve(app.getPath('userData'), 'logs')
    }
  ]
  : [
    {
      level: 'warn',
      path: path.resolve(app.getPath('userData'), 'logs')
    }
  ];

const mainLogger = createLogger({
  name: 'wows-monitor',
  level: isDevelopment() ? 'debug' : 'warn',
  streams
});

export default mainLogger;
