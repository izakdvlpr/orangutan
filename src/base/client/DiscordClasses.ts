import { DiscordClient, Command } from "../../";

import { readdir } from "fs";

const dirCommands = "commands";

export default class DiscordClasses {
  public client: DiscordClient;
  
  constructor(client: DiscordClient) {
    this.client = client;
  }
  
  public init() {
    //this.inicializeCommands();         
  }
  
  private async inicializeCommands() {  
    this.ViewCommands();
  }
  
  private ViewCommands(dirPath = dirCommands, subCommand = false, arr = []) {
    readdir((`${__dirname}/../../${dirPath}`), async (err, folders) => {
      if(subCommand && dirPath !== dirCommands) {
        for(const file of folders) {
          if(file.endsWith(".ts")) {
            arr.push({
              file: file,
              dir: (`${__dirname}/../../${dirPath}/${file}`)
            });
          }
        }                
        
        return this.addSubCommands(arr);
      }      
      
      await Promise.all(folders.map(folder => {                
        this.client.commands.categories.push({ size: 0, name: folder }); 
               
        readdir((`${__dirname}/../../${dirPath}/${folder}`), async (err, files, numFile = 0, arrayContent: any = []) => {
          if(!files) return;          
          while (files.length > numFile) {
            const file = files[numFile];            
            arrayContent.push({
              fileName: file,
              fileFolder: folder
            });            
            ++numFile;
          }          
          return this.pushCommands(arrayContent);
        })
      })); 
    });       
    
    console.log("[DiscordClasses] [CommandsLoader] Files loaded.")
  }
  
  private pushCommands(files) {
    for(const file of files) {
      if(file.fileName.endsWith(".ts")) {
        this.addCommand({
          file: file.fileName,
          dir: (`${__dirname}/../../${dirCommands}/${file.fileFolder}/${file.fileName}`),
          folder: file.fileFolder
        })
      } else {
        this.ViewCommands((`${__dirname}/../../${dirCommands}/${file.fileFolder}/${file.fileName}`), true)
      }
    }
    
    return true;
  }
  
  private async addSubCommands(subcommands) {
    for(const subcommand of subcommands) {
      try {
        const requireSubCommand = (await import(`${subcommand.dir}`)).default;
        const sub = new requireSubCommand(this.client);
        
        if(!(sub instanceof Command)) {
          console.error(`[DiscordClasses] [SubCommandsLoader] [File ${subcommand.file}]No SubCommand!`);
                    
          break;
        }
        
        if(!this.client.commands.subCommands.get(sub.category)) {
          this.client.commands.subCommands.set(sub.category, sub);
        }
      
        this.client.commands.subCommands.get(sub.category);
      } catch (err) {
        console.log(`[DiscordClasses] [SubCommandsLoader] [File ${subcommand.file}] \n${err}`)
      }
    }
  }
  
  private async addCommand({ file, dir, folder }, error = false) {
    if(file.endsWith(".ts")) {
      try {
        (await import(`${dir}`)).default;
      } catch (err) {
        error = true;
        
        console.error(`[DiscordClasses] [CommandsLoader] [File ${file}]\n${err}`);
      } finally {
        if(!error) {
          try {
            const requireCommand = (await import(`${dir}`)).default;
            const name = file.replace(/.ts/g, "").toLowerCase();
            const command = new requireCommand(name, this.client);
            
            ++this.client.commands.categories.find(({ name }) => (name === folder)).size;
            
            return this.client.commands.all.set(name, command);
          } catch (err) {
           console.error(`[DiscordClasses] [CommandsLoader] [File ${file}]\n${err}`);
          }
        }
      }
    }
    
    return true;
  }     
}