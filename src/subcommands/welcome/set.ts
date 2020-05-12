import { DiscordClient, Command, CommandContext } from "../../";

export default class WelcomeSet extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "welcome";
    this.aliases = ["setar"];
    this.category = "config";    
    this.usage = "[name|ID|mention]"    
  }     
  
  public async command(ctx: CommandContext, args: string[]) {    
    const query = args.join(" ");
    const channel = await this.getChannel(ctx, args);
    
    if(!query) return ctx.channel.send(ctx.t("commands:welcome.set.noArgs", { user: ctx.author.username }));
    if(channel === false) return ctx.channel.send(ctx.t("commands:welcome.set.noChannel", { user: ctx.author.username }));
    
    await this.client.controllers.config.welcome(ctx.guild, { 
      on: true,     
      channel: { on: true, id: channel.id },
      private: { on: false, },
      message: ctx.t("events:guildMemberAddMessageDefault"),
      embed: false 
    });
    
    return ctx.channel.send(ctx.t("commands:welcome.set.saved", { user: ctx.author.username, channel: channel.id }))    
  }
}