import { Command, MongoDB, HTTPServer } from "../../";

import { Client, Collection } from "discord.js";
import { readdirSync } from "fs";
import { config } from "dotenv";

config();

export default class DiscordClient extends Client {      
  public events: any[];
  public commands: Collection<string, Command>;      
  public database: MongoDB;    
  public httpserver: HTTPServer;  
  
  constructor(options = {}) {    
    super(options);    
        
    this.commands = new Collection();        
      
    this.inicializeLoaders();
  }  
  
  public async start(token = process.env.DISCORD_TOKEN): Promise<void> {        
    await super.login(token)
      .then(() => console.log("[DiscordClient] Discord Websocket Connect!"))
      .catch(e => console.error(e));
  }
  
  private inicializeLoaders(dirPath = "loaders"): void {
    const files = readdirSync(`${__dirname}/../../${dirPath}`);    
    Promise.all(files.map(async file => {
      const required = (await import(`${__dirname}/../../${dirPath}/${file}`)).default;
      const loader = new required(this);      
      await loader.load();
    }));    
    return console.log(`[DiscordLoaders] I successfully loaded ${files.length} files.`)
  }
}

