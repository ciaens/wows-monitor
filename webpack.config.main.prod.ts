import { WebpackPaths, getProdConfig } from '@stewie/electron';
import { dependencies } from './release/app/package.json';


const configuration = getProdConfig(new WebpackPaths(__dirname), dependencies);
 configuration;
