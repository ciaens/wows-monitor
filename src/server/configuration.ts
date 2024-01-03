import { Express } from 'express';
import { existsSync, readdirSync, readFileSync } from 'fs';
import { join as joinPath, parse as parsePath } from 'path';
import { mapObjectRecursive } from '../main/helper-functions/object-helpers';
import { CONFIGURATION_KEY } from './app-setting-keys';
import { setAppSetting } from './app-settings';
import { environment } from './environment';
import { readJsonSync } from './helpers';

export type Configuration = {
  i18n?: {
    path?: string;
  },
  apiUrl?: string;
  spaSecret?: string;
  client?: {
    appUrl?: string;
    apiUrl?: string;
    i18n?: {
      languages?: string[];
    }
  },
  logging?: any;
}

export function initConfiguration(app: Express) {
  const folder = joinPath(process.cwd(), 'configuration');
  const basePath = joinPath(folder, 'appsettings.json');
  const envPath = joinPath(folder, `appsettings.${environment}.json`);

  let config: any = {};

  if (existsSync(basePath)) {
    config = readJsonSync(basePath);
    console.info('Configuration', 'Loaded File', parsePath(basePath).name);
  }

  if (existsSync(envPath)) {
    config = mapObjectRecursive(readJsonSync(envPath), config);
    console.info('Configuration', 'Loaded File', parsePath(envPath).name);
  }

  for (const env of Object.keys(process.env)) {
    const { section, key } = getSectionAndKey(config, env, '__');
    const value = process.env[env];
    try {
      section[key] = value;
    } catch (error) {
      console.error('Configuration', 'Error reading from env', env, value);
    }
  }

  if (existsSync('/run/secrets')) {
    const secrets = readdirSync('/run/secrets')
      .map(f => parsePath(f));

    secrets.forEach(p => {
      const { section, key } = getSectionAndKey(config, p.name);
      const secretPath = joinPath('/run/secrets', p.base);
      section[key] = readFileSync(joinPath('/run/secrets', p.base), { encoding: 'utf-8' });
      console.info('Configuration', 'Loaded Secret', parsePath(secretPath).name);
    });
  }

  console.info('Configuration', 'Initialized');
  setAppSetting(app, CONFIGURATION_KEY, config);
}

function getSectionAndKey(config: any, key: string, separator = '_') {
  const parts = key.split(separator);
  let curr = config;
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i];
    if (!curr[part])
      curr[part] = {};
    curr = curr[part];
  }
  return { section: curr, key: parts[parts.length - 1] };
}
