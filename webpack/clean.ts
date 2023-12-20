import process from 'process';
import { rimraf } from 'rimraf';
import { WebpackPaths } from './webpack.paths';

const webpackPaths = new WebpackPaths(process.cwd());

const foldersToRemove = [
  webpackPaths.distPath,
  webpackPaths.buildPath
];

foldersToRemove.forEach((folder) => {
  console.log('Removing', folder);
  rimraf.sync(folder);
});
