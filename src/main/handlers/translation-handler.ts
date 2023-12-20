import { readdir } from 'fs/promises';
import { join as joinPath, parse as parsePath } from 'path';
import { ElectronApiProxy } from '../electron-api-proxy';
import { readJson } from '../helper-functions/file-helpers';
import { mapObjectRecursive } from '../helper-functions/object-helpers';
import paths from '../paths';


export async function handleTranslations(langs: string[], api: ElectronApiProxy) {
  const i18nCache = new Map<string, any>();

  const files = (await readdir(paths.i18n))
    .map(f => parsePath(f))
    .filter(p => p.ext.endsWith('json'));

  for (const lang of langs) {
    const langFiles = files.filter(f => f.name.startsWith(lang));

    if (langFiles.length <= 0)
      continue;

    const path = langFiles.find(s => !s.name.endsWith('default'))!;
    const defaultPath = langFiles.find(s => s.name.endsWith('default'));

    const content = await readJson(joinPath(paths.i18n, path.base));

    if (!defaultPath) {
      i18nCache.set(lang, content);
      continue;
    }

    const defaultContent = await readJson(joinPath(paths.i18n, defaultPath.base));
    const mergedContent = mapObjectRecursive(content, defaultContent);
    i18nCache.set(lang, mergedContent);
  }

  api.handleFunction('getTranslation', async lang => i18nCache.get(lang));
}
