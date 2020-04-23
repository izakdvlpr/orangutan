import { DiscordClient } from "@base";

export default class MainListener {
  public client: DiscordClient;
  public events: string[];

  constructor(client: DiscordClient) {
    this.client = client;
    this.events = ["ready"];
  }
  
  public onReady(): void {        
    // this.client.user.setPresence({ activity: { name: "Bot online :)" } });
    
    console.log("[Client] Bot online :)");
  }
}