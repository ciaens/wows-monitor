import { Environment } from './environment.interface';

export const environment: Environment = {
  production: false,
  browser: true,
  desktop: false,
  apiUrl: 'https://api-wows-monitor.docker.localhost',
  gaCode: 'UA-151253199-8',
  appUrl: 'app-wows-monitor.docker.localhost'
};
