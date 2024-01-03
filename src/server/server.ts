import expressStaticGzip from 'express-static-gzip';
import { useClientConfiguration } from './configuration.middleware';
import { mapBrowserPaths, readIndexHtml } from './helpers';
import { useI18N } from './i18n.middleware';
import { runServer } from './run-server';


runServer(app => {
  useI18N(app);
  useClientConfiguration(app);
  // useUnhandledException(app);
  app.get('*.*', expressStaticGzip(mapBrowserPaths(app), {
    serveStatic: {
      maxAge: '1y'
    }
  }));

  const indexHtml = readIndexHtml(mapBrowserPaths(app));

  app.get('*', (req, res) => {
    res.setHeader('Cache-control', 'no-store');
    res.write(indexHtml);
    res.end();
  });
});
