import type { LogLevel } from 'bunyan';

export interface LogEvent {
  level: LogLevel,
  source: string,
  error?: Error,
  message: any[],
  params?: any | null
}
