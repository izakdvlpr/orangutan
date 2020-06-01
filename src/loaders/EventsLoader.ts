import { DiscordClient } from "@base";

import { readdirSync } from "fs";
import { join } from "path"

export default class EventsLoader {  
  public client: DiscordClient;      
  
  constructor(client: DiscordClient) {    
    this.client = client;      
  }
  
  public load(): void {    
    this.inicializeEvents();
  }
  
  private async inicializeEvents(dirPath = "listeners"): Promise<void> {
    const files = readdirSync(join(__dirname, "..", dirPath));
    
    await Promise.all(files.map(async file => {
      const required = (await import(join(__dirname, "..", dirPath, file))).default;
      const evt = new required(this.client);      
      const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);
      
      evt.events.forEach(event => {                        
        this.client.on(event, (...args) => evt["on" + capitalize(event)](...args))
      });
      
      this.client.events.push(evt);      
    }));        
  }  
}