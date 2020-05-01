import { DiscordClient } from "@base";

import { readdirSync } from "fs";

export default class EventsLoader {  
  public client: DiscordClient;      
  
  constructor(client: DiscordClient) {    
    this.client = client;      
  }
  
  public load() {    
    this.inicializeEvents();
  }
  
  private async inicializeEvents(dirPath = "listeners"): Promise<void> {
    const files = readdirSync(`${__dirname}/../${dirPath}`);
    
    await Promise.all(files.map(async file => {
      const required = (await import(`${__dirname}/../${dirPath}/${file}`)).default;
      const evt = new required(this.client);      
      const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);
      
      evt.events.forEach(event => {                        
        this.client.on(event, (...args) => evt["on" + capitalize(event)](...args))
      });
      
      this.client.events.push(evt)
    }));
    console.log(`[EventsLoader] I successfully loaded ${files.length} files.`);
  }  
}