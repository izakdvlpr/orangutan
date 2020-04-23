import { DiscordClient, Command } from "@base";

export default class DevCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["d", "setdev"];
    this.category = "developer";
    this.devOnly = true;    
  }
}