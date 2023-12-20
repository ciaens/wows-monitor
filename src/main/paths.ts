import { join } from 'path';

export default {
  preloadJs: join(__dirname, '../../release/app/dist/main/preload.js'),
  i18n: join(__dirname, '../../dist/desktop/i18n'),
  html: 'http://localhost:4200/index.html',
  icon: (ext: string) => `../../assets/icons/favicon-light.${ext}`
};
