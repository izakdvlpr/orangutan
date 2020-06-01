import { DiscordClient, Command, CommandContext } from "../../";

import { Message } from "discord.js";

export default class PrefixReset extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "prefix";
    this.aliases = ["resetar"];    
    this.category = "config";    
  }     
  
  public async command(ctx: CommandContext): Promise<Message> {            
    await this.client.controllers.config.prefix(ctx.guild.id, process.env.DEFAULT_PREFIX);
    
    return ctx.channel.send(ctx.t("commands:prefix.reset.saved", { user: ctx.author.username }));
  }
}