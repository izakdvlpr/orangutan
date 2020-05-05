import { DiscordClient, Command, CommandContext } from "@base";

export default class HelpCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["h"];
    this.category = "bot";    
  }

  public command(ctx: CommandContext): void {      
    ctx.channel.send("gucci gang bro")
  }
}