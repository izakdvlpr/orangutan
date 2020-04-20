import Client from "@client";
import { CommandContext, CommandOptions } from "./";

export default class Command {
  public client: Client;
  public name: string;
  public aliases: string[];  

  constructor(client: Client, options: CommandOptions) {
    this.client = client;
    this.name = options.name;
    this.aliases = options.aliases;
  }

  public process(command: any, context: CommandContext, { args } = context): void {
    try {
      return command.command(context, args);
    } catch (error) {
      return console.log(new Error(error));
    }
  }
  
  public command(context: CommandContext, args: string[]): void {}
}