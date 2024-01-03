import path, { resolve } from 'path';

export default {
  preloadJs: path.resolve(__dirname, 'preload.js'),
  html: `file://${path.resolve(__dirname, '../renderer/', 'index.html')}`,
  i18n: [path.resolve(__dirname, '../renderer/i18n')],
  icon: (ext: string) => resolve(__dirname, `../renderer/assets/icons/favicon-light.${ext}`),
}
