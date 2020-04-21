import { Command } from "./structures/cmd";
import MongoDB from "./database/MongoDB";

import { Client, Collection } from "discord.js";
import { readdirSync } from "fs";
import { config } from "dotenv";

config();

export default class Foxy extends Client {    
  public commands: Collection<string, Command>;
  public aliases: Collection<string, string>;
  public database: MongoDB;
  
  constructor(options = {}) {    
    super(options);    
                  
    this.commands = new Collection();
    this.aliases = new Collection(); 
                    
    this.inicializeCommands('commands');
    this.inicializeListeners('listeners');
    
    this.inicializeMongoose(process.env.MONGO_URL);
  }  
  
  public async start(token: string): Promise<void> {        
    await super.login(token)
      .then(() => console.log('[Discord] Discord Websocket Connect!'))
      .catch(e => console.error(e));
  }
  
  private async inicializeCommands(dir: string): Promise<void> {
    const folders = readdirSync(`${__dirname}/${dir}`);            
    folders.forEach(folder => {            
      const files = readdirSync(`${__dirname}/${dir}/${folder}`);                  
      files.forEach(async (file) => {
        const CommandClass = (await import(`${__dirname}/${dir}/${folder}/${file}`)).default;
        const command = new CommandClass(this);                            
        this.commands.set(command.name, command);        
        command.aliases.forEach((aliase: string) => this.aliases.set(aliase, command.name))        
      });
    });
  }
  
  private async inicializeListeners(dir: string): Promise<void> {
    const files = readdirSync(`${__dirname}/${dir}`);    
    files.forEach(async (file) => {
      const EventClass = (await import(`${__dirname}/${dir}/${file}`)).default;
      const event = new EventClass(this);      
      for(let i = 0; i < event.names.length; i += 1) {        
        this.on(event.names[i], (...args) => event.event(...args));
      }
    });
  }
  
  private async inicializeMongoose(url: string): Promise<void> {
    const mongoDB = new MongoDB(url);    
    this.database = mongoDB;    
    mongoDB.startConnection()
      .then(() => console.log(`[Database] Conneced!`))
      .catch((e) => console.error(e));
  }
  
  private async inicializeModules(dir: string): Promise<void> {            
    const files = readdirSync(`${__dirname}/${dir}`);      
    files.forEach(async (file) => {
      const ModuleClass = (await import(`${__dirname}/${dir}/${file}`)).default;
      new ModuleClass(this).register();
    });
  }
}

