import { DiscordClient, CommandContext } from "../";

import CommandVerify from "./CommandVerify";

export default class Command extends CommandVerify {
  public name: string;
  public parent: string | any;
  public client: DiscordClient;  
  public aliases: string[];  
  public category: string;  
  public subCommandsOnly: boolean;  
  public usage: string;     
  public subCommands: any[]; 
  public devOnly: boolean;
  public guildOnly: boolean;   
  public argsRequired: boolean;
  public invalidArgsMessage: string;
  public permissions: { client: string[], user: string[] };    
  public cooldownTime: number;
  public cooldown: Set<string>;  

  constructor(name, client: DiscordClient) {        
    super(client);
    
    this.name = name;
    this.parent = "";
    this.client = client;
    this.aliases = [];
    this.category = "normal";
    this.subCommandsOnly = false;    
    this.usage = "";    
    this.subCommands = [];
    this.devOnly = false;
    this.guildOnly = true;        
    this.argsRequired = false;
    this.invalidArgsMessage = "";
    this.permissions = {
      client: ["SEND_MESSAGES", "USE_EXTERNAL_EMOJIS"],
      user: []
    };                
    this.cooldownTime = 3000;
    this.cooldown = new Set();    
  }
  
  public startCooldown(user: any): void {
    this.cooldown.add(user);
    setTimeout(() => {
      this.cooldown.delete(user);
    }, this.cooldownTime);
  }

  public async process(context: CommandContext, args: string[]) {                   
    try {
      return await this.verify(context, args);
    } catch (err) {
      this.client.logError("COMMAND", err)
      
      return context.channel.send(context.t("errors:commandError", { user: context.author.username, type: err.message }));
    }
  }          
}