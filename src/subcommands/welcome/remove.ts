import { DiscordClient, Command, CommandContext } from "../../";

export default class WelcomeRemove extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "welcome";
    this.aliases = ["remover"];
    this.category = "config";
  }     
  
  public async command(ctx: CommandContext, args: string[]) {    
    const input = args.join(" ");
    const channel = await this.getChannel(ctx, args);
    const { config: { welcome } }: any = await this.client.database.guilds.get(ctx.guild.id, "config");
    
    if(!welcome.on) return ctx.channel.send(ctx.t("commands:welcome.remove.verify", { user: ctx.author.username, prefix: ctx.prefix, parent: this.parent }));
    if(!input) return ctx.channel.send(ctx.t("commands:welcome.remove.noArgs", { user: ctx.author.username }));
    if(channel === false) return ctx.channel.send(ctx.t("commands:welcome.remove.noChannel", { user: ctx.author.username }));
    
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
    
    return ctx.channel.send(ctx.t("commands:welcome.remove.saved", { user: ctx.author.username, channel: channel.id }));
  }
}