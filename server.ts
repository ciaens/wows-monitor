import { runServer, useStaticApplication } from '@stewie/framework-server';

runServer(app => {
  // useClientLogging(app);
  // useI18N(app);
  // useClientConfiguration(app);
  // useUnhandledException(app);
  // useStaticGzipFiles(app);
  useStaticApplication(app);
});

