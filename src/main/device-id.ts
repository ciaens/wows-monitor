import { randomUUID } from 'crypto';
import { app } from 'electron';
import { join } from 'path';
import { readJson, writeJson } from './helper-functions/file-helpers';
import mainLogger from './logging/setup-logging';

const logger = mainLogger.child({ logger: 'DeviceId' });

let cached: string | undefined;

/**
 * Stable per-installation identifier sent to the API as `deviceId`.
 * Deliberately NOT derived from the machine (/etc/machine-id etc.): a random UUID created on
 * first run and persisted in userData, so it identifies this install only and can be reset by
 * deleting the file.
 */
export async function getDeviceId(): Promise<string> {
  if (cached)
    return cached;

  const path = join(app.getPath('userData'), 'device-id.json');
  try {
    const stored = await readJson<{ id?: string }>(path);
    if (stored?.id && typeof stored.id === 'string')
      return cached = stored.id;
  } catch {
    // first run or unreadable file: fall through and create a new id
  }

  cached = randomUUID();
  try {
    await writeJson(path, { id: cached });
  } catch (error) {
    logger.warn(error, 'Could not persist device id; a new one will be generated next start');
  }
  return cached;
}
