import { DiscordClient } from "../";

import { readdir } from "fs";

export default class ControllerLoader {  
  public client: DiscordClient;  
  public controllers: object;
    
  constructor(client: DiscordClient) {    
    this.client = client;    
    this.controllers = {}
  }
  
  public load() {
    this.client.controllers = this.controllers
    
    return this.inicializeControllers();
  }
  
  private inicializeControllers(dirPath = "controllers") {
    readdir((`${__dirname}/../${dirPath}`), async (err, files) => {
      await Promise.all(files.map(async file => {
        const required = (await import(`${__dirname}/../${dirPath}/${file}`)).default;
        const controller = new required(this.client);
        
        this.controllers[controller.name] = controller;        
      }));
    });
  }
}