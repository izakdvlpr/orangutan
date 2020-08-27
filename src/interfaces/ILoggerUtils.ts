import { LoggerOptions } from '../utils/LoggerUtils';

export default interface ILoggerUtils {
  readonly log: (ctx: string, { tags, color }: LoggerOptions) => void;
  readonly error: (ctx: string, { tags, color }: LoggerOptions) => void;
  readonly warn: (ctx: string, { tags, color }: LoggerOptions) => void;
  readonly debug: (ctx: string, { tags, color }: LoggerOptions) => void;
  readonly ready: (ctx: string, { tags, color }: LoggerOptions) => void;
}
