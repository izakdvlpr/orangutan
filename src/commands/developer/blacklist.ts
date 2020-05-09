import { DiscordClient, Command } from "@base";

export default class BlacklistCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["botban"];
    this.category = "developer";
    this.subCommandsOnly = true;        
    this.devOnly = true;
  }      
}