import Client from "@client";
import { Command, CommandContext } from "../../structures/cmd";

export default class PingCommand extends Command {
  constructor(client: Client) {
    super(client, {
      name: 'ping',
      aliases: ['pong']
    });        
  }

  command(ctx: CommandContext, args: string[]): void {      
    ctx.channel.send('Pong!')
  }
}