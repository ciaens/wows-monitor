import { LogLevel } from 'bunyan';
import * as pc from 'picocolors';
import * as process from 'process';

const LevelNameMapping: { [key: number]: string } = {
  10: 'trace',
  20: 'debug',
  30: 'info',
  40: 'warn',
  50: 'error',
  60: 'fatal'
};

const ColorWriters: { [key: number]: (msg: string) => string } = {
  10: (msg) => pc.gray(msg),
  20: (msg) => pc.white(msg),
  30: (msg) => pc.white(msg),
  40: (msg) => pc.yellow(msg),
  50: (msg) => pc.red(msg),
  60: (msg) => pc.white(pc.bgRed(msg))
};

function parseMsg(msg: string, data: any) {
  const regex = new RegExp('(\\{\\w*\\})', 'g');
  let results;
  let i = 0;
  while ((results = regex.exec(msg)) != null && i < 10) {
    const match = results[0];
    const key = match.slice(1, match.length - 1);
    msg = msg.replaceAll(match, data[key]);
    i++;
  }
  return msg;
}

export class ConsoleStream {

  private newLineStackRegex = new RegExp(/^\s{4}/, 'gm');
  private errorSpacer = '\t       ';


  write(data1: any) {
    const { name, hostname, pid, logger, level, err, msg, time, v, source, ...params } = data1;

    const writer = ColorWriters[level];
    const levelStr = LevelNameMapping[level] + ':';
    const levelSpacer = ''.padStart(levelStr.length, ' ') + '\t';

    let loggerName = logger ?? name;
    if(source){
      loggerName += ` (${source})`;
    }

    process.stdout.write(writer(levelStr));
    process.stdout.write('\t');
    process.stdout.write(loggerName);
    process.stdout.write(' - ');
    process.stdout.write(parseMsg(msg, params));
    process.stdout.write('\n');

    for(const key of Object.keys(params)) {
      process.stdout.write(levelSpacer);
      process.stdout.write(key + ': ' + JSON.stringify(params[key]));
      process.stdout.write('\n');
    }

    if (err?.stack) {
      process.stdout.write(levelSpacer);
      process.stdout.write(err.stack.replace(this.newLineStackRegex, this.errorSpacer));
      process.stdout.write('\n');
    }
  }
}
