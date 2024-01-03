import * as pc from 'picocolors';
import { BunyanLog } from './bunyan-log';

const LevelNameMapping: { [key: number]: string } = {
  10: 'trace',
  20: 'debug',
  30: 'info',
  40: 'warn',
  50: 'error',
  60: 'fatal'
};

const ColorWriters: { [key: number]: (msg: string) => string} = {
  10: (msg) => pc.gray(msg),
  20: (msg) => pc.white(msg),
  30: (msg) => pc.white(msg),
  40: (msg) => pc.yellow(msg),
  50: (msg) => pc.red(msg),
  60: (msg) => pc.white(pc.bgRed(msg)),
}

function parseMsg(msg: string, data: any) {
  const regex = new RegExp('(\\{\\w*\\})', 'g');
  let results;
  let i = 0;
  while((results = regex.exec(msg)) != null && i < 10){
    const match = results[0];
    const key = match.slice(1, match.length-1);
    msg = msg.replaceAll(match, data[key]);
    i++;
  }
  return msg;
}

export class ConsoleStream {
  write(data: BunyanLog & any) {
    const writer = ColorWriters[data.level];
    const levelStr = LevelNameMapping[data.level] + ':';
    process.stdout.write(writer(levelStr));
    process.stdout.write('\t');
    process.stdout.write(data.logger ?? data.name);
    process.stdout.write('\n');
    process.stdout.write(''.padStart(levelStr.length, ' '));
    process.stdout.write('\t');
    process.stdout.write(parseMsg(data.msg, data));
    process.stdout.write('\n');
    if(data.err?.stack) {
      process.stdout.write(data.err.stack);
      process.stdout.write('\n');
    }
  }
}
