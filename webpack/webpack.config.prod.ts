import path from 'path';
import TerserPlugin from 'terser-webpack-plugin';
import { TsconfigPathsPlugin } from 'tsconfig-paths-webpack-plugin';
import webpack from 'webpack';
import { dependencies } from '../release/app/package.json';
import { WebpackPaths } from './webpack.paths';

const config = getConfig(new WebpackPaths(process.cwd()), dependencies)
export default config;

export function getConfig(webpackPaths: WebpackPaths, externalDeps?: Object, plugins?: any[]) {

  const configuration: webpack.Configuration = {
    // devtool: 'source-map',
    externals: [...Object.keys(externalDeps || {})],
    stats: 'normal',
    mode: 'production',
    target: 'electron-main',
    entry: {
      entry: path.join(webpackPaths.srcMainPath, 'entry.ts'),
      preload: path.join(webpackPaths.srcPreloadPath, 'preload.ts'),
    },

    output: {
      path: webpackPaths.distMainPath,
      filename: '[name].js',
      library: {
        type: 'umd',
      },
    },
    module: {
      rules: [
        {
          test: /\.[jt]sx?$/,
          exclude: /node_modules/,
          use: {
            loader: 'ts-loader',
            options: {
              // src/main/tsconfig.json: bundler resolution (needed for @stewie/framework exports maps)
              configFile: path.resolve(webpackPaths.srcMainPath, 'tsconfig.json'),
              // Remove this line to enable type checking in webpack builds
              // transpileOnly: true,
              compilerOptions: {
                module: 'esnext',
              },
            },
          },
        },
      ],
    },
    optimization: {
      usedExports: false,
      minimizer: [
        new TerserPlugin({
          parallel: true,
        }),
      ],
    },
    resolve: {
      extensions: ['.js', '.json', '.ts'],
      modules: [webpackPaths.srcPath, webpackPaths.rootNodeModulesPath],
      // There is no need to add aliases here, the paths in tsconfig get mirrored
      plugins: [new TsconfigPathsPlugin({configFile: path.resolve(webpackPaths.srcMainPath, 'tsconfig.json')})],
      alias: {
        [path.resolve(webpackPaths.srcMainPath, 'paths.ts')]: path.resolve(webpackPaths.srcMainPath, 'paths.production.ts')
      }
    },

    plugins: [
      new webpack.EnvironmentPlugin({
        NODE_ENV: 'production',
        DEBUG_PROD: false,
        START_MINIMIZED: false,
      }),
      ...(plugins ?? [])
      // new webpack.DefinePlugin({
      //   'process.type': '"browser"',
      // }),
    ],

    /**
     * Disables webpack processing of __dirname and __filename.
     * If you run the bundle in node.js it falls back to these values of node.js.
     * https://github.com/webpack/webpack/issues/2010
     */
    node: {
      __dirname: false,
      __filename: false,
    },
  };

  return configuration;
}
