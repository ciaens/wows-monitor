import { readFileSync } from 'fs';
import { readFile, writeFile } from 'fs/promises';

export function readJsonSync<T>(path: string): T {
  return JSON.parse(readFileSync(path, { encoding: 'utf-8' })) as T;
}

export async function readJson<T>(path: string): Promise<T> {
  return JSON.parse(await readFile(path, { encoding: 'utf-8' })) as T;
}

export async function writeJson<T>(path: string, content: T): Promise<any> {
  await writeFile(path, JSON.stringify(content), {encoding: 'utf-8', flag: 'w'});
}
