import { DiscordClient } from "@base";

import { readdir, readdirSync } from "fs";

export default class CommandsLoader {  
  public client: DiscordClient;  
  
  constructor(client: DiscordClient) {    
    this.client = client;
  }
  
  public load(): any {
    this.viewCommands();    
    this.subCommandsTest();
  }    
  
  private async viewCommands(dirPath = "commands"): Promise<void> {
    readdir((`${__dirname}/../${dirPath}`), async (err, folders) => {      
      await Promise.all(folders.map(folder => {
        this.client.commands.categories.push({
          size: 0,
          name: folder
        });        
        
        readdir((`${__dirname}/../${dirPath}/${folder}`), async (err, files, error = false) => {
          if(!files) return;
             
          for(const file of files) {
            if(file.endsWith(".ts")) {
              try {
                (await import(`${__dirname}/../${dirPath}/${folder}/${file}`)).default;
              } catch (err) {
                error = true; 
                               
                console.error(`[DiscordClasses] [CommandsLoader] [File ${file}]\n${err}`);
              } finally {
                if(!error) {
                  try {
                    const required = (await import(`${__dirname}/../${dirPath}/${folder}/${file}`)).default;
                    const name = file.replace(/.ts/g, "").toLowerCase();
                    const command = new required(name, this.client);                    
                    
                    ++this.client.commands.categories.find(({ name }) => (name === folder)).size;                    
                    
                    return this.client.commands.all.set(name, command);
                  } catch (err) {
                   console.error(`[DiscordClasses] [CommandsLoader] [File ${file}]\n${err}`);
                  }
                }
              }
            }
          }          
        });
      }));      
    });
  }
  
  private subCommandsTest(path = "./subcommands") {
    readdir((`${__dirname}/../${path}`), async (err, folders) => {      
      await Promise.all(folders.map(folder => {                
        readdir((`${__dirname}/../${path}/${folder}`), async (err, files) => {
          if(!files) return;
          
          for(const file of files) {
            if(file.endsWith(".ts")) {
              const required = (await import(`${__dirname}/.${path}/${folder}/${file}`)).default;
              const name = file.replace(/.ts/g, "").toLowerCase();
              const command = new required(name, this.client);
              
              this.client.commands.all.get(command.parent).subCommands.push(command);
            }
          }
        })
      }))
    });        
  }
  
  private async subCommands(dirPath = "subcommands"): Promise<void> {
    readdir((`${__dirname}/../${dirPath}`), async (err, folders) => {      
      await Promise.all(folders.map(folder => {                
        readdir((`${__dirname}/../${dirPath}/${folder}`), async (err, files, error = false) => {
          if(!files) return;
             
          for(const file of files) {
            if(file.endsWith(".ts")) {
              try {
                (await import(`${__dirname}/../${dirPath}/${folder}/${file}`)).default;
              } catch (err) {
                error = true; 
                               
                console.error(`[DiscordClasses] [SubCommandsLoader] [File ${file}]\n${err}`);
              } finally {
                if(!error) {
                  try {
                    const required = (await import(`${__dirname}/../${dirPath}/${folder}/${file}`)).default;
                    const name = file.replace(/.ts/g, "").toLowerCase();
                    const command = new required(name, this.client);                                                                             
                    
                    return this.client.commands.all.get(folder).subCommands.push(command);
                  } catch (err) {
                   console.error(`[DiscordClasses] [SubCommandsLoader] [File ${file}]\n${err}`);
                  }
                }
              }
            }
          }          
        });
      }));      
    });
  } 
}