import path from 'path';
import TerserPlugin from 'terser-webpack-plugin';
import { TsconfigPathsPlugin } from 'tsconfig-paths-webpack-plugin';
import webpack from 'webpack';

const config = getConfig()
export default config;

export function getConfig() {

  const configuration: webpack.Configuration = {
    // devtool: 'source-map',
    stats: 'normal',
    mode: 'production',
    target: 'node',
    entry: {
      main: path.resolve('src/server/server.ts')
    },

    output: {
      path: path.resolve('dist/server'),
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
              // Remove this line to enable type checking in webpack builds
              // transpileOnly: true,
              // compilerOptions: {
              //   module: 'esnext',
              // },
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
      modules: [path.resolve('src/server'), 'node_modules'],
      // There is no need to add aliases here, the paths in tsconfig get mirrored
      plugins: [new TsconfigPathsPlugin({configFile: path.resolve('src/server/tsconfig.json')})]
    },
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
