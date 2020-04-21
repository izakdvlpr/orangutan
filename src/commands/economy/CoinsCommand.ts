import Client from "@client";
import { Command, CommandContext } from "../../structures/cmd";

export default class CoinsCommand extends Command {
  constructor(client: Client) {
    super(client, {
      name: 'coins',
      aliases: ['money']
    });        
  }

  async command(ctx: CommandContext): Promise<void> {      
    const { coins } = await this.client.database.users.get(ctx.author.id, 'coins');
    
    ctx.channel.send(`Seus coins: \`${coins}\``)
  }
}