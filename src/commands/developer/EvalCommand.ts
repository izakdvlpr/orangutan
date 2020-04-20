import Client from "@client";
import { Command, CommandContext } from "../../structures/cmd";

export default class EvalCommand extends Command {
  constructor(client: Client) {
    super(client, {
      name: 'eval',
      aliases: ['e']
    });
  }

  command(ctx: CommandContext): void {        
    ctx.channel.send('eval')
  }
}