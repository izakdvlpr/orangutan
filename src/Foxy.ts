import Command from "./structures/cmd/Command";

import Discord from "discord.js";
import Fs from "fs";
import Dotenv from "dotenv";

Dotenv.config();

export default class Foxy extends Discord.Client {    
  public commands: Discord.Collection<string, Command>;
  public aliases: Discord.Collection<string, string>;
  
  constructor(options = {}) {    
    super(options);    
                  
    this.commands = new Discord.Collection();
    this.aliases = new Discord.Collection();                 
    this.inicializeCommands('commands');
    this.inicializeListeners('listeners');
  }  
  
  public async start(): Promise<void> {        
    await super.login(process.env.DISCORD_TOKEN).then(() => console.log('Discord Websocket Connect!')).catch(e => console.error(e));
  }
  
  private async inicializeCommands(dir: string): Promise<void> {
    const folders = Fs.readdirSync(`${__dirname}/${dir}`);            
    folders.forEach(folder => {            
      const files = Fs.readdirSync(`${__dirname}/${dir}/${folder}`);                  
      files.forEach(async (file) => {
        const CommandClass = (await import(`${__dirname}/${dir}/${folder}/${file}`)).default;
        const command = new CommandClass(this);                            
        this.commands.set(command.name, command);        
        command.aliases.forEach((aliase: string) => this.aliases.set(aliase, command.name))        
      });
    });
  }
  
  private async inicializeListeners(dir: string): Promise<void> {
    const files = Fs.readdirSync(`${__dirname}/${dir}`);    
    files.forEach(async (file) => {
      const EventClass = (await import(`${__dirname}/${dir}/${file}`)).default;
      const event = new EventClass(this);      
      for(let i = 0; i < event.names.length; i += 1) {        
        this.on(event.names[i], (...args) => event.event(...args));
      }
    });
  }
  
  public async inicializeModules(dir: string): Promise<void> {            
    const files = Fs.readdirSync(`${__dirname}/${dir}`);      
    files.forEach(async (file) => {
      const ModuleClass = (await import(`${__dirname}/${dir}/${file}`)).default;
      new ModuleClass(this).register();
    });
  }
}

