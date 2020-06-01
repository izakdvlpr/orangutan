import { DiscordClient } from "@base";

import { readdir } from "fs";
import { join } from "path";

export default class CommandsLoader {  
  public client: DiscordClient;  
  
  constructor(client: DiscordClient) {    
    this.client = client;
  }
  
  public load(): void {
    this.inicializeCommands();    
    this.inicializeSubCommands();
  }
  
  private inicializeCommands(path = "commands"): void {
    readdir((join(__dirname, "..", path)), async (err, folders) => {      
      await Promise.all(folders.map(folder => {                             
        readdir((join(__dirname, "..", path, folder)), async (err, files) => {
          if(!files) return;
          
          for(const file of files) {
            const required = (await import(join(__dirname, "..", path, folder, file))).default;
            const name = file.replace(/.ts/g, "").toLowerCase();
            const command = new required(name, this.client);                            
                  
            this.client.commands.set(name, command);                        
          }          
        });
      }));
    });       
  }
  
  private inicializeSubCommands(path = "subcommands"): void {
    readdir((join(__dirname, "..", path)), async (err, folders) => {      
      await Promise.all(folders.map(folder => {                
        readdir((join(__dirname, "..", path, folder)), async (err, files) => {
          if(!files) return;
          
          for(const file of files) {
            const required = (await import(join(__dirname, "..", path, folder, file))).default;
            const name = file.replace(/.ts/g, "").toLowerCase();
            const command = new required(name, this.client);
            
            this.client.commands.get(command.parent).subCommands.push(command);            
          }                  
        })
      }))
    });        
  }    
}