import { DiscordClient, DiscordEmbed, CommandContext } from "../";

import CommandUtils from "./CommandUtils";

export default class Command extends CommandUtils {
  public name: string;
  public parent: string | any;
  public client: DiscordClient;  
  public aliases: string[];  
  public category: string;  
  public subCommandsOnly: boolean;
  public usage: string;  
  public description: string; 
  public subCommands: any[]; 
  public devOnly: boolean;    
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
    this.description = "";
    this.subCommands = [];
    this.devOnly = false;        
    this.permissions = { client: ["SEND_MESSAGES", "USE_EXTERNAL_EMOJIS"], user: [""] };                
    this.cooldownTime = 3000;
    this.cooldown = new Set();    
  }
  
  public startCooldown(user: any): void {
    this.cooldown.add(user);
    setTimeout(() => {
      this.cooldown.delete(user);
    }, this.cooldownTime);
  }

  public process(context: CommandContext, args: string[]): void {                 
    let sub = this.subCommands.find(s => s.name === args[0] || s.aliases.includes(args[0]))
    
    try {
      if(sub) {
        return this.process(context, args.slice(1));
      } else if (!sub && this.subCommandsOnly) {
        this.embedHelpSubCommand(context);
      } else {
        return this.command(context, args);
      }
    } catch (err) {
      console.error(err);
    }
  }    
  
  public embedHelpSubCommand(context: CommandContext): any {
    const tag = `${context.prefix + this.name}`;    
    
    return context.channel.send(new DiscordEmbed()      
      .setTitle("SubComandos")
      .setDescription(this.subCommands.map((c) => `\`${tag} ${c.name}\``).join("\n"))
    )
  }
    
  public command(context: CommandContext, args: string[]): void {}    
}