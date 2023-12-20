import path from 'path';

export default {
  preloadJs: 'preload.js',
  html: `file://${path.resolve(__dirname, '../renderer/', 'index.html')}`
}
