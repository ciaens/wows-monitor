import { readdir } from 'fs/promises';
import { join as joinPath, parse as parsePath } from 'path';
import { ElectronApiProxy } from '../electron-api-proxy';
import { readJson } from '../helper-functions/file-helpers';
import { mapObjectRecursive } from '../helper-functions/object-helpers';

const i18nCache = new Map<string, any>();

export async function handleTranslations(i18nFolder: string, langs: string[], api: ElectronApiProxy) {
  const files = (await readdir(i18nFolder))
    .map(f => parsePath(f))
    .filter(p => p.ext.endsWith('json'));

  for (const lang of langs) {
    const langFiles = files.filter(f => f.name.startsWith(lang));

    if (langFiles.length <= 0)
      continue;

    const path = langFiles.find(s => !s.name.endsWith('default'))!;
    const defaultPath = langFiles.find(s => s.name.endsWith('default'));

    const content = await readJson(joinPath(i18nFolder, path.base));

    if (!defaultPath) {
      i18nCache.set(lang, content);
      continue;
    }

    const defaultContent = await readJson(joinPath(i18nFolder, defaultPath.base));
    const mergedContent = mapObjectRecursive(content, defaultContent);
    i18nCache.set(lang, mergedContent);
  }

  api.handleFunction('getTranslation', getTranslation);
}

async function getTranslation(lang: string): Promise<Object> {
  return i18nCache.get(lang);
}
