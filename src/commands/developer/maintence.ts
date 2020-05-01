import { DiscordClient, Command } from "@base";

export default class MaintenceCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["m", "manu"];
    this.category = "developer";
    this.subCommandsOnly = true;    
    this.description = "Atia ou desativa comandos da lista."
    this.devOnly = true;
  }      
}