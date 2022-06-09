import glob from 'glob';
import { readFile, writeFile } from "fs/promises";


const files = await getAllFiles(process.argv[2]);
const patterns = [
  [new RegExp('p-d-flex', 'g'), 'flex'],
  [new RegExp('p-ai-(sm|md|xl|lg)-(center|start|end)', 'g'), '$1:align-items-$2'],
  [new RegExp('p-jc-(sm|md|xl|lg)-(center|start|end|between)', 'g'), '$1:justify-content-$2'],
  [new RegExp('p-ai-(center|start|end)', 'g'), 'align-items-$1'],
  [new RegExp('p-jc-(center|start|end|between)', 'g'), 'justify-content-$1'],
  [new RegExp('p-flex-column', 'g'), 'flex-column'],
  [new RegExp('p-flex-row', 'g'), 'flex-row'],
  [new RegExp('p-flex-grow', 'g'), 'flex-grow-1'],
  [new RegExp('p-p(t|r|b|l)-(sm|md|xl|lg)-(\d*)', 'g'), '$2:p$1-$3'],
  [new RegExp('p-m(t|r|b|l)-(sm|md|xl|lg)-(\d*)', 'g'), '$2:m$1-$3'],
  [new RegExp('p-p(t|r|b|l)-(\d*)', 'g'), 'p$1-$2'],
  [new RegExp('p-m(t|r|b|l)-(\d*)', 'g'), 'm$1-$2'],
  [new RegExp('p-p-(\d*)', 'g'), 'p$1'],
  [new RegExp('p-m-(\d*)', 'g'), 'm$1'],
  [new RegExp('p-grid', 'g'), 'grid'],
  [new RegExp('p-col-(\d*)', 'g'), 'col-$1'],
  [new RegExp('p-(lg|sm|xl|md)-(\d*)', 'g'), '$1:col-$2'],
  [new RegExp('p-text(left|right|center)', 'g'), 'text-$1']
];

for (let file of files) {
  let content = await readFile(file, { encoding: 'utf-8' });
  for (let pattern of patterns) {
    content = content.replace(pattern[0], pattern[1]);
  }
  await writeFile(file, content, { encoding: 'utf-8' });
}

async function getAllFiles(path) {
  return new Promise((resolve) => {
    glob(path + '/**/*.{ts,html}', null, (err, resp) => resolve(resp));
  })
}
