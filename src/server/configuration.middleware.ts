import { Express } from 'express';
import { CONFIGURATION_KEY } from './app-setting-keys';
import { getAppSetting } from './app-settings';

export function useClientConfiguration(app: Express) {
  const configuration = getAppSetting(app, CONFIGURATION_KEY);

  app.get('/environment-configuration', (req, res) => {
    res.setHeader('Cache-control', 'no-store');
    if (!configuration.client) {
      res.json({});
      return;
    }
    res.json(configuration.client);
  });
}
