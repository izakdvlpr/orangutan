import { DiscordClient, Command, CommandContext } from "@base";

export default class WelcomeCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["bv"];
    this.category = "config"; 
    this.subCommandsOnly = true;   
  }

  public command(ctx: CommandContext): void {      
    ctx.channel.send("pls")
  }
}