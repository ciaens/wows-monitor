import { Express } from 'express';

export interface AppSettingKey<T>{key: string};

export function makeAppSettingKey<T>(key: string): AppSettingKey<T> {
  return {key};
}

export function setAppSetting<T>(app: Express, key: AppSettingKey<T>, value: any){
  app.set(key.key, value);
}

export function getAppSetting<T>(app: Express, key: AppSettingKey<T>): T {
  return app.get(key.key) as T;
}
