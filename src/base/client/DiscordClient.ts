import { Command, MongoDB, HTTPServer } from "../../";

import { Client, Collection } from "discord.js";
import { readdirSync } from "fs";
import { i18n } from "i18next";
import { config } from "dotenv";
import chalk from "chalk";
import _ from "lodash";

config();

export default class DiscordClient extends Client {      
  public events: any[];
  public commands: Collection<string, Command>;      
  public database: MongoDB;    
  public httpserver: HTTPServer;  
  public controllers: any;
  public language: i18n;
  
  constructor(options = {}) {    
    super(options);    
        
    this.commands = new Collection();        
    this.events = [];
      
    this.inicializeLoaders();
  }  
  
  public async start(token = process.env.DISCORD_TOKEN) {    
    await super.login(token);      
  }
  
  private inicializeLoaders(dirPath = "loaders") {
    const files = readdirSync(`${__dirname}/../../${dirPath}`);
    Promise.all(files.map(async file => {
      const required = (await import(`${__dirname}/../../${dirPath}/${file}`)).default;
      const loader = new required(this);     
       
      await loader.load();
    }));    
    return console.log(`[DiscordLoaders] I successfully loaded ${files.length} files.`)
  }
}

