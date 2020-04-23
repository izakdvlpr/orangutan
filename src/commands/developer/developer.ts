import { DiscordClient, Command } from "@base";

export default class DeveloperCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["dev", "setdev"];
    this.category = "developer";
    this.devOnly = true;
    this.subCommandsOnly = true;
  }
}
