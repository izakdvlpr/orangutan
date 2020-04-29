import { DiscordClient } from "../";

import CommandManager from "./CommandManager";

export default class CommandUtils extends CommandManager {
  public client: DiscordClient;
  
  constructor(client: DiscordClient) {
    super(client);
    
    this.client = client;
  }
  
  public getUser(): void {}
  
  public getChannel(): void {}
  
  public getRole(): void {}
}