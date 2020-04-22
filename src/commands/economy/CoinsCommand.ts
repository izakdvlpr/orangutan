import Client from "@client";
import { Command, CommandContext } from "../../structures/cmd";

export default class CoinsCommand extends Command {
  constructor(client: Client) {
    super(client, {
      name: "coins",
      aliases: ["money"],
      category: "economy",
      usage: {
        txt: "none",
        need: "none",
      },
      requirements: {
        devOnly: false,
        guildOnly: true,
      },
      permissions: {
        client: [],
        user: [],
      },
      cooldownTime: 4000
    });        
  }

  async command(ctx: CommandContext): Promise<void> {      
    
    const { globalCoins } = await this.client.database.users.get(ctx.author.id, "globalCoins");
    
    ctx.channel.send(`Global Coins: \`${globalCoins}\``);
  }
}