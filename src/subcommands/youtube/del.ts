import { DiscordClient, Command, CommandContext } from "@base";

export default class YoutubeDel extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "youtube";
    this.aliases = ["deletar"];
    this.category = "config";        
  }     
  
  command(ctx: CommandContext, args: string[]): void {
    ctx.channel.send('ok')
  }
}