import { DiscordClient, Command, CommandContext } from "@base";

export default class YoutubeInfo extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "youtube";
    this.aliases = ["infor"];
    this.category = "config";        
  }     
  
  command(ctx: CommandContext, args: string[]): void {
    ctx.channel.send('ok')
  }
}