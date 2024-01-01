import { resolve } from 'path';

export default {
  preloadJs: resolve('release/app/dist/main/preload.js'),
  i18n: [resolve('src/renderer/i18n'), resolve('node_modules/@stewie/framework/assets/i18n')],
  icon: (ext: string) => resolve(`assets/icons/favicon-light.${ext}`),
  html: 'http://localhost:4200/index.html',

};
