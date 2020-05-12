import { DiscordClient, Command } from "@base";

export default class WelcomeCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["bv"];
    this.category = "config"; 
    this.subCommandsOnly = true;  
    this.permissions = { client: [], user: ["MANAGE_CHANNELS"] }; 
  }
}