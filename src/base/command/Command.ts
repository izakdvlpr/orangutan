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
  public guildOnly: boolean;   
  public argsRequired: boolean;
  public invalidArgsMessage: string;
  public permissions: {
    client: string[],
    user: string[]
  };    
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
    this.guildOnly = true;        
    this.argsRequired = false;
    this.invalidArgsMessage = "";
    this.permissions = {
      client: ["SEND_MESSAGES", "USE_EXTERNAL_EMOJIS"],
      user: [""]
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

  public process(context: CommandContext, args: string[]) {           
    let sub = this.subCommands.find(s => s.name === args[0] || s.aliases.includes(args[0]))
    
    try {
      if(sub) {                  
        return sub.command(context, args.slice(1));
      } else if (!sub && this.subCommandsOnly) {
        return context.channel.send(this.embedHelpSubCommand(context));
      } else {
        return this.command(context, args);
      }
    } catch (err) {
      return context.channel.send(context.t("errors:commandError", { user: context.author.username, type: err.message }));
    }
  }    
  
  private embedHelpSubCommand(context: CommandContext): any {          
    return new DiscordEmbed(context.author)      
      .setTitle(`Informações do comando: "${this.name}"`)
      .setDescription(this.description)
      .addField("Sub Comandos", this.subCommands.map((s) => `\`${context.prefix + this.name} ${s.name} ${s.usage}\` ${s.description}`).join("\n"))
      .addField("Ajuda", [
        this.subCommands.map((s) => `\`${context.prefix + "help"} ${this.name} ${s.name}\``).join("\n"),
        " ",
        `Possui alguma dúvida sobre meus comandos? Entre no meu [suporte](${process.env.SUPPORT_LINK}) e envie no chat de dúvidas sua dúvida.`
      ].join("\n"))
      .setFooter(context.author.tag, context.author.displayAvatarURL())
      .setTimestamp()
  }
    
  public command(context: CommandContext, args: string[]): void {}    
}