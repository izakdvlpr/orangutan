import { DiscordClient, Command, CommandContext } from "@base";

export default class PingCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["ms"];
    this.category = "bot";    
  }

  public command(ctx: CommandContext): void {      
    ctx.channel.send(":ping_pong:")
  }
}