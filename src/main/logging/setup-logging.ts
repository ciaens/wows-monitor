import { createLogger, Stream as BunyanStream } from 'bunyan';
import { app } from 'electron';
import { existsSync, mkdirSync } from 'fs';
import { join, resolve } from 'path';
import { isDevelopment } from '../consts';
import { ConsoleStream } from './console-stream';

export const logPath = resolve(app.getPath('userData'), 'logs');

if(!existsSync(logPath))
  mkdirSync(logPath);

const streams: BunyanStream[] = isDevelopment
  ? [
    {
      type: 'raw',
      level: 'trace',
      stream: new ConsoleStream()
    },
    {
      level: 'warn',
      type: 'rotating-file',
      path: join(logPath, 'logs.log'),
      count: 1,
      period: '1d'
    }
  ]
  : [
    {
      level: 'warn',
      type: 'rotating-file',
      path: join(logPath, 'logs.log'),
      count: 7,
      period: '1d'
    }
  ];

const mainLogger = createLogger({
  name: 'wows-monitor',
  level: isDevelopment ? 'trace' : 'warn',
  hostname: 'unused',
  streams
});

export default mainLogger;
