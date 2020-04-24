import { DiscordClient, Command } from "@base";

export default class YoutubeCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["yt"];
    this.category = "config";    
    this.subCommandsOnly = true;
  }
  
  command(ctx) {
    ctx.channel.send('puts n deu o subcommands')
  }
}