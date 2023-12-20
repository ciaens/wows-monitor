import { WebpackPaths, getPreloadConfig } from '@stewie/electron';
import { dependencies } from './release/app/package.json';


export default getPreloadConfig(new WebpackPaths(__dirname), dependencies);
