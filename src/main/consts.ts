import * as os from 'os';

export const isDevelopment = process.env['NODE_ENV'] === 'development';
export const isWindows = os.platform() === 'win32';
export const isPortable = process.env['PORTABLE_EXECUTABLE_DIR'] != null;
