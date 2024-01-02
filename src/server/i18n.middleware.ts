import { Express } from 'express';
import { readdirSync } from 'fs';
import { join as joinPath, parse as parsePath } from 'path';
import { mapObjectRecursive } from '../main/helper-functions/object-helpers';
import { CONFIGURATION_KEY, I18N_CACHE_KEY } from './app-setting-keys';
import { getAppSetting, setAppSetting } from './app-settings';
import { Configuration } from './configuration';
import { mapBrowserPaths, readJsonSync } from './helpers';


export function useI18N(app: Express) {

  const configuration = getAppSetting<Configuration>(app, CONFIGURATION_KEY);

  const folder: string = mapBrowserPaths(app, configuration.i18n?.path ?? 'i18n');
  const langs: string[] = configuration.client?.i18n?.languages ?? ['en'];

  const files = readdirSync(folder)
    .map(f => parsePath(f))
    .filter(p => p.ext.endsWith('json'));

  const i18nCache = new Map<string, any>();

  for (const lang of langs) {
    const langFiles = files.filter(f => f.name.startsWith(lang));

    if (langFiles.length <= 0)
      continue;

    const path = langFiles.find(s => !s.name.endsWith('default'))!;
    const defaultPath = langFiles.find(s => s.name.endsWith('default'));

    const content = readJsonSync(joinPath(folder, path.base));

    if (!defaultPath) {
      i18nCache.set(lang, content);
      continue;
    }

    const defaultContent = readJsonSync(joinPath(folder, defaultPath.base));
    const mergedContent = mapObjectRecursive(content, defaultContent);
    i18nCache.set(lang, mergedContent);
  }

  setAppSetting(app, I18N_CACHE_KEY, i18nCache);

  app.get('/i18n/:lang', (req, res) => {
    const lang = req.params.lang;
    res.set('Cache-control', `no-store`);
    res.statusCode = 200;

    if (i18nCache.has(lang))
      res.json(i18nCache.get(lang));
    else
      res.json({});
  });
}
