import { runServer, useClientConfiguration, useI18N, useStaticApplication, useStaticGzipFiles } from '@stewie/framework-server';

runServer(app => {
  // useClientLogging(app);
  useI18N(app);
  useClientConfiguration(app);
  // useUnhandledException(app);
  useStaticGzipFiles(app);
  useStaticApplication(app);
});

