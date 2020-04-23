import { DiscordClasses, Command, MongoDB, HTTPServer } from "../../";

import { Client, Collection } from "discord.js";
import { config } from "dotenv";

config();

export default class DiscordClient extends Client {      
  public commands: {
    all: Collection<string, Command>,
    subCommands: Collection<string, Command>,
    categories: any[],
  };      
  public database: MongoDB;    
  public httpserver: HTTPServer;  
  
  constructor(options = {}) {    
    super(options);    
        
    this.commands = {
      all: new Collection(),
      subCommands: new Collection,
      categories: []
    };        
    
    this.inicializeClasses();                      
  }  
  
  public async start(token = process.env.DISCORD_TOKEN): Promise<void> {        
    await super.login(token).then(() => console.log("[Discord] Discord Websocket Connect!")).catch(e => console.error(e));
  }
  
  public inicializeClasses(): void {
    const classes = new DiscordClasses(this);
    
    classes.init();
  }  
}

