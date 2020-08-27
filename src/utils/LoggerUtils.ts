import chalk from 'chalk';
import moment from 'moment';

const timestamp = `<${moment().format('YYYY-MM-DD HH:mm:ss')}>`;

export interface LoggerOptions {
  tags?: string[];
  color?: string;
}

export default class Logger {
  static log(ctx: string, { tags = [], color = 'blue' }: LoggerOptions) {
    console.log(
      ...tags.map(
        t =>
          `${chalk.blue(timestamp)} ${chalk.bgBlue('[LOG]')} ${chalk.blue(
            `[${t}]:`,
          )}`,
      ),
      chalk[color](ctx),
    );
  }

  static error(ctx: string, { tags = [], color = 'red' }: LoggerOptions) {
    console.log(
      ...tags.map(
        t =>
          `${chalk.red(timestamp)} ${chalk.bgRed('[ERROR]')} ${chalk.red(
            `[${t}]`,
          )}`,
      ),
      chalk[color](ctx),
    );
  }

  static warn(ctx: string, { tags = [], color = 'yellow' }: LoggerOptions) {
    console.log(
      ...tags.map(
        t =>
          `${chalk.yellow(timestamp)} ${chalk.bgYellow(
            '[WARN]',
          )} ${chalk.yellow(`[${t}]`)}`,
      ),
      chalk[color](ctx),
    );
  }

  static debug(ctx: string, { tags = [], color = 'green' }: LoggerOptions) {
    console.log(
      ...tags.map(
        t =>
          `${chalk.green(timestamp)} ${chalk.bgGreen('[DEBUG]')} ${chalk.green(
            `[${t}]`,
          )}`,
      ),
      chalk[color](ctx),
    );
  }

  static ready(ctx: string, { tags = [], color = 'green' }: LoggerOptions) {
    console.log(
      ...tags.map(
        t =>
          `${chalk.green(timestamp)} ${chalk.green('[READY]')} ${chalk.green(
            `[${t}]`,
          )}`,
      ),
      chalk[color](ctx),
    );
  }
}
