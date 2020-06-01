import { DiscordClient, DiscordEmbed, Command, CommandContext } from "../../";

import { Message } from "discord.js";

export default class WelcomeMessage extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "welcome";
    this.aliases = ["msg"];
    this.category = "config";
  }     
  
  public async command(ctx: CommandContext, args: string[]): Promise<Message> {    
    const input = args.join(" ");  
    const channel = await this.getChannel(ctx, args);
    const { config: { welcome } }: any = await this.client.database.guilds.get(ctx.guild.id, "config");    
    
    if(!welcome.on) return ctx.channel.send(ctx.t("commands:welcome.message.verify", { user: ctx.author.username, prefix: ctx.prefix, parent: this.parent }));
    if(!input) return ctx.channel.send(ctx.t("commands:welcome.message.noArgs.content", { user: ctx.author.username, prefix: ctx.prefix, parent: this.parent }),
      new DiscordEmbed()
        .setAuthor(`${this.parent} ${this.name}`, this.client.user.displayAvatarURL())
        .setDescription(ctx.t("commands:welcome.message.noArgs.title"))
        .addField(ctx.t("commands:welcome.message.noArgs.field.howtouse.title"), ctx.t("commands:welcome.message.noArgs.field.howtouse.description", { prefix: ctx.prefix, parent: this.parent, name: this.name }))
        .addField(ctx.t("commands:welcome.message.noArgs.field.variables.title"), ctx.t("commands:welcome.message.noArgs.field.variables.description"))
        .addField(ctx.t("commands:welcome.message.noArgs.field.example.title"), ctx.t("commands:welcome.message.noArgs.field.example.description", { prefix: ctx.prefix, parent: this.parent, name: this.name }))
        .setFooter(ctx.t("commands:welcome.message.noArgs.field.footer", { prefix: ctx.prefix }))
    );
    if(channel === false) return ctx.channel.send(ctx.t("commands:welcome.message.noChannel", { user: ctx.author.username }));  
        
    await this.client.controllers.config.welcome(ctx.guild, { 
      on: true,     
      channel: {
        on: true,
        id: channel.id
      },
      private: {
        on: false
      },
      message: input,
      embed: false 
    });
    
    return ctx.channel.send(ctx.t("commands:welcome.message.saved", { user: ctx.author.username, channel: channel.id }));
  }    
}