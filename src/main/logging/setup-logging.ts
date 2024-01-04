import { createLogger, Stream as BunyanStream } from 'bunyan';
import RotatingFileStream from 'bunyan-rotating-file-stream';
import { app } from 'electron';
import { existsSync, mkdirSync } from 'fs';
import { join, resolve } from 'path';
import { isDevelopment } from '../consts';
import { ConsoleStream } from './console-stream';

export const logPath = resolve(app.getPath('userData'), 'logs');

if (!existsSync(logPath))
  mkdirSync(logPath);

function getRotatingFileStream(count: number) {
  return {
    type: 'raw',
    level: 'warn',
    stream: new RotatingFileStream({
      path: join(logPath, 'logs.log'),
      period: '1d',          // daily rotation
      totalFiles: count,
      rotateExisting: false,  // Give ourselves a clean file when we start up, based on period
      threshold: '10m',      // Rotate log files larger than 10 megabytes
      totalSize: '20m',      // Don't keep more than 20mb of archived log files
      gzip: false             // Compress the archive log files to save space
    })
  };
}

const streams: BunyanStream[] = isDevelopment
  ? [
    {
      type: 'raw',
      level: 'trace',
      stream: new ConsoleStream()
    },
    getRotatingFileStream(1) as any as BunyanStream
  ]
  : [
    getRotatingFileStream(7) as any as BunyanStream
  ];

const mainLogger = createLogger({
  name: 'wows-monitor',
  version: '1.3.1',
  level: isDevelopment ? 'trace' : 'warn',
  hostname: 'unused',
  streams
});

export default mainLogger;
