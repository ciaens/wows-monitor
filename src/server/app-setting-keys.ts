import * as Logger from 'bunyan';
import { makeAppSettingKey } from './app-settings';

export const CONFIGURATION_KEY = makeAppSettingKey<any>('configuration');
export const I18N_CACHE_KEY = makeAppSettingKey<Map<string, any>>('i18n_cache');
export const LOGGER_KEY = makeAppSettingKey<Logger>('logger');
