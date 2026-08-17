import * as path from 'path';
import webpack from 'webpack';
import { WebpackPaths } from './webpack.paths';
import { dependencies } from '../release/app/package.json';

const config = getConfig(new WebpackPaths(process.cwd()), dependencies)
export default config;

function getConfig(webpackPaths: WebpackPaths, externalDeps?: Object){
  const configuration: webpack.Configuration = {
    devtool: 'inline-source-map',

    mode: 'development',

    target: 'electron-preload',

    entry: path.join(webpackPaths.srcPreloadPath, 'preload.ts'),

    output: {
      path: webpackPaths.distMainPath,
      filename: 'preload.js',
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
              configFile: path.resolve(webpackPaths.srcMainPath, 'tsconfig.json'),
              // Remove this line to enable type checking in webpack builds
              transpileOnly: true,
              compilerOptions: {
                module: 'esnext',
              },
            },
          },
        },
      ],
    },
    plugins: [
      // new BundleAnalyzerPlugin({
      //   analyzerMode: process.env.ANALYZE === 'true' ? 'server' : 'disabled',
      // }),

      /**
       * Create global constants which can be configured at compile time.
       *
       * Useful for allowing different behaviour between development builds and
       * release builds
       *
       * NODE_ENV should be production so that modules do not perform certain
       * development checks
       *
       * By default, use 'development' as NODE_ENV. This can be overriden with
       * 'staging', for example, by changing the ENV variables in the npm scripts
       */
      new webpack.EnvironmentPlugin({
        NODE_ENV: 'development',
      })
      // new webpack.LoaderOptionsPlugin({
      //   debug: true,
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

    watch: true,
  };

  return configuration;
}
