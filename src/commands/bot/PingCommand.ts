import Client from "@client";
import { Command, CommandContext } from "../../structures/cmd";

export default class PingCommand extends Command {
  constructor(client: Client) {
    super(client, {
      name: "ping",
      aliases: ["pong"],
      category: "bot",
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
      cooldownTime: 3000
    });        
  }

  command(ctx: CommandContext): void {      
    ctx.channel.send("PONG!")
  }
}