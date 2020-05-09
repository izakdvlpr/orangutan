import { DiscordClient, Command } from "@base";

export default class MaintenanceCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["manu"];
    this.category = "developer";
    this.subCommandsOnly = true;    
    this.devOnly = true;
  }      
}