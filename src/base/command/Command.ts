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
    const getUsage = (sub) => {
      if (sub.usage) {
        return `${context.prefix}${this.name} ${sub.name} ${sub.usage}`;
      } else {
        return `${context.prefix}${this.name} ${sub.name}`;
      }
    }
    
    return new DiscordEmbed(context.author)
      .setAuthor(context.t("errors:helpSubCommand.title", { name: this.name }), this.client.user.avatarURL())           
      .setDescription(context.t(`description:commands.${this.name}`))
      .addField(context.t("errors:helpSubCommand.fields.subCommnds"), this.subCommands.map((sub) => `\`${getUsage(sub)}\` ${context.t(`description:subcommands.${this.name}.${sub.name}`)}`).join("\n"))
      .addField(context.t("errors:helpSubCommand.fields.help"), [this.subCommands.map((sub) => `\`${context.prefix}help ${this.name} ${sub.name}\``).join("\n"), " ", context.t("errors:helpSubCommand.support", { link: process.env.SUPPORT_LINK })].join("\n"))
      .setThumbnail(this.client.user.avatarURL())
      .setFooter(context.author.tag, context.author.displayAvatarURL())
      .setTimestamp();
  }
    
  public command(context: CommandContext, args: string[]): void {}    
}