import { DiscordClient, Command, CommandContext } from "../../";

export default class WelcomeSet extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "welcome";
    this.aliases = ["setar"];
    this.category = "config";        
  }     
  
  public async command(ctx: CommandContext, args: string[]) {    
    ctx.channel.send('ok')
  }
}