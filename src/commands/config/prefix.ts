import { DiscordClient, Command } from "@base";

export default class PrefixCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
        
    this.category = "config"; 
    this.description = "Fique a vontade para poder mudar meu prefix, estou a disposição em lhe ajduar :)"
    this.subCommandsOnly = true;   
  }  
}