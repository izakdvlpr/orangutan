import { Command, MongoDB, HTTPServer } from "../../";

import { Client, Collection } from "discord.js";
import { readdirSync } from "fs";
import { i18n } from "i18next";
import { PlayerManager } from "discord.js-lavalink";
import { config } from "dotenv";
import { join } from "path";
import chalk from "chalk";
import moment from "moment";
import _ from "lodash";

config();

export default class DiscordClient extends Client {      
  public events: any[];
  public commands: Collection<string, Command>;      
  public database: MongoDB;    
  public httpserver: HTTPServer;  
  public controllers: any;
  public language: i18n;
  public playerManager: PlayerManager;
  
  constructor(options = {}) {    
    super(options);
        
    this.commands = new Collection();        
    this.events = [];
      
    this.inicializeLoaders();
  }  
  
  public async start(token = process.env.DISCORD_TOKEN): Promise<void> {        
    await super.login(token);      
  }
  
  public log(message, { tags = [], bold = false, italic = false, underline = false, reversed = false, bgColor = false, color = "white" } = {}) {
    const timestamp = `<${moment().format("YYYY-MM-DD HH:mm:ss")}>`;
    const colorFunction = _.get(chalk, [bold, italic, underline, reversed, bgColor, color].filter(Boolean).join("."));
    console.log(...tags.map(t => `${chalk.green(timestamp)} ${chalk.blue(`[${t}]`)}`), colorFunction(message))
  }
  
  public logError(...args): void {    
    const timestamp = `<${moment().format("YYYY-MM-DD HH:mm:ss")}>`;
    const tags = args.length > 1 ? args.slice(0, -1).map(t => `${t}`) : [];
    console.error(chalk.red("[ErrorLog]"), ...tags.map(t => `${chalk.green(timestamp)} ${chalk.blue(`[${t}]`)}`), args[args.length - 1]);
  }
  
  private inicializeLoaders(dirPath = "loaders"): void {
    const files = readdirSync(join(__dirname, "..", "..", dirPath));
    Promise.all(files.map(async file => {
      const required = (await import(join(__dirname, "..", "..", dirPath, file))).default;
      const loader = new required(this);     
       
      await loader.load();
    }));    
    
    return this.log(`Loading a total of ${files.length} files.`, { tags: ["DiscordLoaders"] });
  }
}

