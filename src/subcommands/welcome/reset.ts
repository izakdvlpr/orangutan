import { DiscordClient, Command, CommandContext } from "../..";

import { Message } from "discord.js";

export default class WelcomeReset extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "welcome"; 
    this.aliases = ["resetar"];
    this.category = "config";
  }     
  
  public async command(ctx: CommandContext): Promise<Message> {         
    const { config: { welcome } }: any = await this.client.database.guilds.get(ctx.guild.id, "config");
    
    if(!welcome.on) return ctx.channel.send(ctx.t("commands:welcome.reset.verify", { user: ctx.author.username, prefix: ctx.prefix, parent: this.parent }));    
    
    await this.client.controllers.config.welcome(ctx.guild, { 
      on: false,     
      channel: {
        on: false,
        id: null
      },
      private: {
        on: false
      },
      message: null,
      embed: false 
    });
    
    return ctx.channel.send(ctx.t("commands:welcome.reset.saved", { user: ctx.author.username }));
  }
}