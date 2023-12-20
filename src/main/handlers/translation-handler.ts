import { readdir } from 'fs/promises';
import { join as joinPath, parse as parsePath, ParsedPath, resolve } from 'path';
import { ElectronApiProxy } from '../electron-api-proxy';
import { readJson } from '../helper-functions/file-helpers';
import { mapObjectRecursive } from '../helper-functions/object-helpers';
import mainLogger from '../logging/setup-logging';
import paths from '../paths';

const logger = mainLogger.child({ logger: 'TranslationHandler' });

export async function handleTranslations(langs: string[], api: ElectronApiProxy) {
  const i18nCache = new Map<string, any>();

  const files: ParsedPath[] = [];

  for (const path of paths.i18n) {
    files.push(...(await readdir(path))
      .map(f => parsePath(resolve(path, f)))
      .filter(p => p.ext.endsWith('json')));
  }

  for (const lang of langs) {
    const langFiles = files.filter(f => f.name.startsWith(lang));

    if (langFiles.length <= 0)
      continue;

    const path = langFiles.find(s => !s.name.endsWith('default'))!;
    const defaultPath = langFiles.find(s => s.name.endsWith('default'));

    const content = await readJson(joinPath(path.dir, path.base));

    if (!defaultPath) {
      i18nCache.set(lang, content);
      continue;
    }

    const defaultContent = await readJson(joinPath(defaultPath.dir, defaultPath.base));
    const mergedContent = mapObjectRecursive(content, defaultContent);
    i18nCache.set(lang, mergedContent);
  }

  api.handleFunction('getTranslation', async lang => i18nCache.get(lang));

  logger.trace('Setup done');
}
