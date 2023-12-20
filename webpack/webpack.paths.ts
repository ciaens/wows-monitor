import * as path from 'path';

export class WebpackPaths {
  readonly rootPath: string;
  readonly rootNodeModulesPath: string;
  readonly srcPath: string;
  readonly srcMainPath: string;
  readonly srcPreloadPath: string;
  readonly srcRendererPath: string;
  readonly releasePath: string;
  readonly appPath: string;
  readonly appPackagePath: string;
  readonly appNodeModulesPath: string;
  readonly distPath: string;
  readonly distMainPath: string;
  readonly distRendererPath: string;
  readonly buildPath: string;

  constructor(dir: string) {
    this.rootPath = dir;
    this.rootNodeModulesPath = path.join(this.rootPath, 'node_modules');

    this.srcPath = path.join(this.rootPath, 'src');
    this.srcMainPath = path.join(this.srcPath, 'main');
    this.srcPreloadPath = path.join(this.srcPath, 'preload');
    this.srcRendererPath = path.join(this.srcPath, 'renderer');

    this.releasePath = path.join(this.rootPath, 'release');
    this.appPath = path.join(this.releasePath, 'app');
    this.appPackagePath = path.join(this.appPath, 'package.json');
    this.appNodeModulesPath = path.join(this.appPath, 'node_modules');

    this.distPath = path.join(this.appPath, 'dist');
    this.distMainPath = path.join(this.distPath, 'main');
    this.distRendererPath = path.join(this.distPath, 'renderer');

    this.buildPath = path.join(this.releasePath, 'build');
  }
}
