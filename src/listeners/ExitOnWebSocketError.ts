import { DiscordClient } from "@base";

export default class ExitOnWebSocketError {
  public client: DiscordClient;
  public events: string[];

  constructor(client: DiscordClient) {        
    this.client = client;
    this.events = ["error"];
  }        
  
  public async onError(error): Promise<void> {
    console.log(error);    
    process.exit(1);
  }
}