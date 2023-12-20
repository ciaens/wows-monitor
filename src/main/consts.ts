import * as os from 'os';

export const isDevelopment = process.env['NODE_ENV'] === 'development';
export const isWindows = os.platform() === 'win32';
