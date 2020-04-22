import Client from "@client";

import CommandManager from "./CommandManager";

export default class CommandUtils extends CommandManager{
  public client: Client;
  
  constructor(client: Client) {
    super(client);
    
    this.client = client;
  }
  
  public getUser(): void {}
  public getChannel(): void {}
  public getRole(): void {}
}