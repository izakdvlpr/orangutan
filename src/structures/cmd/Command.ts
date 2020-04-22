import Client from "@client";

import { CommandContext } from "./";
import CommandUtils from "./CommandUtils";

export default class Command extends CommandUtils {
  public client: Client;
  public name: string;
  public aliases: string[];  
  public category: string;
  public usage: {
    txt: string,
    need: string,
  };
  public requirements: {
    devOnly: boolean,
    guildOnly: boolean,
  };
  public permissions: {
    client: string[],
    user: string[],
  };

  constructor(client: Client, options) {        
    super(client);
    
    this.client = client;
    this.name = options.name || "no name";
    this.aliases = options.aliases || [];
    this.category = options.category || "none";
    this.usage = {
      txt: options.usage.txt || "none",
      need: options.usage.need || "none"
    };
    this.requirements = {
      devOnly: options.requirements.devOnly || false,
      guildOnly: options.requirements.guildOnly || false,
    };
    this.permissions = {
      client: options.permissions.client || ["SEND_MESSAGES", "USE_EXTERNAL_EMOJIS"],
      user: options.permissions.user || [""]
    }
  }

  public process(context: CommandContext, { args } = context): void {        
    try{
      if(context.channel.type === "dm" || (context.guild && context.channel.permissionsFor(this.client.user!).has('SEND_MESSAGES'))) {
        if(this.requirements.guildOnly && !context.guild) context.channel.send('Este comando só pode ser usando em um servidor.');
        if(this.requirements.devOnly && !process.env.DISCORD_DEVELOPER.includes(context.author.id)) context.channel.send('Desculpe mais este comando é reservador para meus desenvolvedores.');

        this.command(context, args);
      } else {
        return context = null;
      }
    } catch (err) {      
      context.channel.send(`\`\`\`js\n${err.message}\`\`\``)
    } 
  }
  
  public command(context: CommandContext, args: string[]): void {}
}