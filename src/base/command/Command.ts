import { DiscordClient, CommandContext } from "../";

import CommandUtils from "./CommandUtils";

export default class Command extends CommandUtils {
  public name: string;
  public parent: string;
  public client: DiscordClient;  
  public aliases: string[];  
  public category: string;  
  public requirements: { devOnly: boolean, guildOnly: boolean };
  public permissions: { client: string[], user: string[] };
  public subCommandsOnly: boolean
  public cooldownTime: number;
  public cooldown: Set<string>;
  public subCommands: string[];

  constructor(name, client: DiscordClient) {        
    super(client);
    
    this.name = name;
    this.parent = "";
    this.client = client;
    this.aliases = [];
    this.category = "normal";
    this.requirements = { devOnly: false, guildOnly: false };
    this.permissions = { client: ["SEND_MESSAGES", "USE_EXTERNAL_EMOJIS"], user: [""] };
    this.subCommandsOnly = false;
    this.cooldownTime = 3000,
    this.cooldown = new Set();
    
    this.subCommands = [];
  }
  
  public startCooldown(user: any): void {
    this.cooldown.add(user);
    setTimeout(() => {
      this.cooldown.delete(user);
    }, this.cooldownTime);
  }

  public process(context: CommandContext, { args } = context): void {         
    try {                
      this.command(context, args);
    } catch (err) {      
      context.channel.send(`**${context.author.username}**, sorry but there was an error in my system..\n\`\`\`js\n${err.message}\`\`\``)
    } 
  }
  
  public command(context: CommandContext, args: string[]): void {}    
}