import { DiscordClient, DiscordEmbed, CommandContext } from "../";

import CommandUtils from "./CommandUtils";

export default class Command extends CommandUtils {
  public name: string;
  public parent: string | any;
  public client: DiscordClient;  
  public aliases: string[];  
  public category: string;  
  public usage: string;  
  public description: string;  
  public devOnly: boolean;
  public guildOnly: boolean;
  public argsRequired: boolean;
  public permissions: { client: string[], user: string[] };
  public invalidArgsMessage: string | any;  
  public subcommand: boolean;
  public cooldownTime: number;
  public cooldown: Set<string>;

  constructor(name, client: DiscordClient, subcommand = false) {        
    super(client);
    
    this.name = name;
    this.parent = "";
    this.client = client;
    this.aliases = [];
    this.category = "normal";
    this.usage = "";
    this.description = "";
    this.devOnly = false;
    this.guildOnly = false;
    this.argsRequired = false;    
    this.permissions = { client: ["SEND_MESSAGES", "USE_EXTERNAL_EMOJIS"], user: [""] };    
    this.invalidArgsMessage = "Invalid";
    this.subcommand = subcommand;
    
    if (this.subcommand) {
      this.parent = "" || console.log(new Error(`[DisocrdCommand] File ${this.name} no command reference!`))
    } else {
      this.cooldownTime = 3000;
      this.cooldown = new Set(); 
    }        
  }
  
  public startCooldown(user: any): void {
    this.cooldown.add(user);
    setTimeout(() => {
      this.cooldown.delete(user);
    }, this.cooldownTime);
  }

  public process(context: CommandContext, { args } = context): void {         
    const sub: any = this.client.commands.subCommands.find((c: any) => c.name === args[0] || c.aliases.includes(args[0]));
    
    if(sub)
      return this.command(context, args.slice(1))
    else if (!sub && this.subcommand)
      context.channel.send(this.embedHelpSubCommand(context))
    else
      return this.command(context, args);
  }
  
  public invalidUsageMessage(command, message): void {
    return message.channel.send(`usa assim: {prefix}${command.name}${command.usage}`)
  }
  
  public embedHelpSubCommand(context: CommandContext): any {
    const tag = `${context.prefix + this.name} ${this.usage}`
    const embed = new DiscordEmbed()
      .setAuthor(this.client.user.username, this.client.user.displayAvatarURL({ format: 'jpg' }))
      .setTitle("SubComandos")
      .setDescription(this.client.commands.subCommands.map((c: any) => `\`${tag} ${c.name} ${c.usage}\` ${c.description}`).join("\n"))
      .setFooter(context.author.tag, context.author.displayAvatarURL({ format: "jpg" }))
      .setColor(process.env.EMBED_COLOR)
      .setTimestamp(new Date())

    return context.channel.send(embed)
  }
  
  public proess(context: CommandContext): void {};
  public command(context: CommandContext, args: string[]): void {}    
}