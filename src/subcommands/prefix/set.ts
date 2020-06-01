import { DiscordClient, Command, CommandContext } from "../../";

import { Message } from "discord.js";

export default class PrefixSet extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "prefix";
    this.aliases = ["setar"];
    this.usage = "<prefix>"
    this.category = "config";    
  }     
  
  public async command(ctx: CommandContext, args: string[]): Promise<Message> {    
    const input = args.join(" ");
    
    if(!input) return ctx.channel.send(ctx.t("commands:prefix.set.noArgs", { user: ctx.author.username }));
    if(input.length > 3) return ctx.channel.send(ctx.t("commands:prefix.set.prefixLimit", { user: ctx.author.username }));
    
    await this.client.controllers.config.prefix(ctx.guild.id, input);    
    
    return ctx.channel.send(ctx.t("commands:prefix.set.saved", { input, user: ctx.author.username }));
  }
}