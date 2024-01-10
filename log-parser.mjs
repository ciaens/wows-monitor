import { readFile } from 'fs/promises';
import { createWriteStream } from 'fs';
import { resolve, dirname } from "path";
import pc from "picocolors";


const LevelNameMapping = {
  10: 'trace',
  20: 'debug',
  30: 'info',
  40: 'warn',
  50: 'error',
  60: 'fatal'
};


const path = process.argv.length === 3 && process.argv[2] ? process.argv[2] : resolve(process.env.APPDATA, 'wows-monitor', 'logs', 'logs.log');
const parsedPath = resolve(dirname(path), 'parsed-log.log');
const content = await readFile(path, { encoding: 'utf8' });
const logs = content.split('}\n');

const stream = createWriteStream(parsedPath, { encoding: "utf-8" });
for (const log of logs) {
  try {
    parse(JSON.parse(log + '}'), stream);
  } catch (e) {
    console.log();
  }

}


function parse(log, stream) {
  const { name, hostname, pid, logger, level, err, msg, time, v, source, ...params } = log;

  const levelStr = LevelNameMapping[level] + ':';
  const levelSpacer = ''.padStart(levelStr.length, ' ') + '\t';

  let loggerName = logger ?? name;
  if (source) {
    loggerName += ` (${source})`;
  }

  stream.write(levelStr);
  stream.write('\t');
  stream.write(loggerName);
  stream.write(' - ');
  stream.write(msg);
  stream.write('\n');

  stream.write(levelSpacer);
  stream.write('time: ' + time);
  stream.write('\n');
  for (const key of Object.keys(params)) {
    stream.write(levelSpacer);
    stream.write(key + ': ' + JSON.stringify(params[key]));
    stream.write('\n');
  }

  if (err?.stack) {
    stream.write(levelSpacer);
    stream.write(err.stack.replace(this.newLineStackRegex, this.errorSpacer));
    stream.write('\n');
  }
  stream.write('\n');
}
