import * as fs from 'fs';
import { globSync } from 'glob';
import * as path from "path";

const pathArg = process.argv[2];

const tsFiles = new globSync('**/*.ts', { cwd: pathArg, realpath: true })
  .map(f => path.join(pathArg, f));

const messageKeys = {};

for (let file of tsFiles) {
  let fileContent = fs.readFileSync(file, { encoding: 'utf-8' });

  const keys = fileContent.matchAll(/(uiSuccess|uiInfo|uiWarn|uiError)\(\'([\w\.]*)\'\)/g);

  for(const key of keys) {
    messageKeys[key[2]] = {
      summary: 'marker(\'uimessages.' + key[2] + '.summary\')',
      detail: 'marker(\'uimessages.' + key[2] + '.detail\')'
    }

    fileContent = fileContent.replaceAll(key[0], key[1] + '(messagingKeys.' + key[2] + ')')
  }

  fileContent = fileContent
    .replaceAll('MessageWrapperService', 'MESSAGING')
    .replaceAll('uiSuccess', 'success')
    .replaceAll('uiWarn', 'warn')
    .replaceAll('uiError', 'error')
    .replaceAll('uiInfo', 'info');

  fs.writeFileSync(file, fileContent, { encoding: 'utf-8' });
}

console.log(JSON.stringify(messageKeys, null, '  ').replaceAll('"', ''));
