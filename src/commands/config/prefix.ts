import { DiscordClient, Command } from "@base";

export default class PrefixCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
        
    this.category = "config";     
    this.subCommandsOnly = true;
    this.permissions = { client: [], user: ["MANAGE_GUILD"] }; 
  }  
}