import { DiscordClient, DiscordEmbed, Command, CommandContext, Constants } from "../../";

import { Message } from "discord.js";

export default class ConfigsCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["cfgs", "settings", "status"];    
    this.category = "config";
    this.permissions = { client: [], user: ["MANAGE_GUILD"] };
  }
  
  public async command(ctx: CommandContext) {        
    const embedMenu = new DiscordEmbed()
      .setAuthor(ctx.t("commands:configs.ctx"), this.client.user.displayAvatarURL())        
      .setDescription([
        ctx.t("commands:configs.description"),
        " ",
        ctx.t("commands:configs.menu.autorole", { emoji: Constants.AUTOROLE_EMOJI }),
        ctx.t("commands:configs.menu.counter", { emoji: Constants.COUNTER_EMOJI }),
        ctx.t("commands:configs.menu.welcome", { emoji: Constants.WELCOME_EMOJI }),
        ctx.t("commands:configs.menu.leave", { emoji: Constants.LEAVE_EMOJI }),
        ctx.t("commands:configs.menu.prefix", { emoji: Constants.PREFIX_EMOJI }),
        ctx.t("commands:configs.menu.language", { emoji: Constants.LANGUAGE_EMOJI }),
      ].join("\n"));
      
    await this.ReactEmojis(ctx, embedMenu);
  }
  
  private async ReactEmojis(ctx: CommandContext, embedMenu) {
    const { config }: any = await this.client.database.guilds.get(ctx.guild.id, "config");
    
    return ctx.channel.send(embedMenu).then(async msg => {
      await msg.react(Constants.AUTOROLE_EMOJI);
      await msg.react(Constants.COUNTER_EMOJI);
      await msg.react(Constants.WELCOME_EMOJI);
      await msg.react(Constants.LEAVE_EMOJI);
      await msg.react(Constants.PREFIX_EMOJI);
      await msg.react(Constants.LANGUAGE_EMOJI);
      
      this.AutoRole(ctx, msg, config.autorole, embedMenu);
    });  
  }
  
  private AutoRole(ctx: CommandContext, message: Message, { on, id }, embedMenu) {
    const embedAutoRole = new DiscordEmbed()
      .setAuthor(ctx.t("commands:configs.module.autorole.ctx"), this.client.user.displayAvatarURL())
      .setDescription([
        ctx.t("commands:configs.module.autorole.on", { on: on ? Constants.SWITCH_ON_EMOJI : Constants.SWITCH_OFF_EMOJI }),
        ctx.t("commands:configs.module.autorole.role.id", { id: id ? id : ctx.t("commands:configs.module.autorole.role.none") }),
      ].join("\n"));
    
    message.createReactionCollector((react, user) => (
      (react.emoji.name === Constants.AUTOROLE_EMOJI) && (user.id === ctx.author.id)
    )).on("collect", async () => {
      await message.delete();      
      return ctx.channel.send(embedAutoRole).then(async msg => {
        await msg.react(Constants.BACK_EMOJI);        
        await this.BackToMenu(ctx, msg, embedMenu);
      });
    });  
  }
  
  private async BackToMenu(ctx, message, embedMenu) {    
    message.createReactionCollector((react, user) => (
      (react.emoji.name === Constants.BACK_EMOJI) && (user.id === ctx.author.id)
    )).on("collect", async () => {
      await message.delete();      
      await this.ReactEmojis(ctx, embedMenu)
    });
  }
  
  public async slaman(ctx: CommandContext) {
    const { config: { autorole, counter, welcome, leave, prefix, language } }: any = await this.client.database.guilds.get(ctx.guild.id, "config");
    
    let WelcomeMsg = welcome.message;    
    
    if(WelcomeMsg.length > 20) WelcomeMsg = WelcomeMsg.slice(0, 20) + '...';
        
    return ctx.channel.send(
      new DiscordEmbed()
        .setAuthor(ctx.t("commands:configs.ctx"), this.client.user.displayAvatarURL())        
        .setDescription([        
          ctx.t("commands:configs.config.autorole.ctx"),
          ctx.t("commands:configs.config.autorole.on", { on: autorole.on ? Constants.SWITCH_ON_EMOJI : Constants.SWITCH_OFF_EMOJI }),
          ctx.t("commands:configs.config.autorole.role.id", { id: autorole.id || ctx.t("commands:configs.config.autorole.role.none") }),          
          ctx.t("commands:configs.config.autorole.use", { prefix }),
          ctx.t("commands:configs.config.counter.ctx"),
          ctx.t("commands:configs.config.counter.on", { on: counter.on ? Constants.SWITCH_ON_EMOJI : Constants.SWITCH_OFF_EMOJI }),
          ctx.t("commands:configs.config.counter.channel.id", { id: counter.channel || ctx.t("commands:configs.config.counter.channel.none") }),        
          ctx.t("commands:configs.config.counter.use", { prefix }),
          ctx.t("commands:configs.config.welcome.ctx"),
          ctx.t("commands:configs.config.welcome.on", { on: welcome.on ? Constants.SWITCH_ON_EMOJI : Constants.SWITCH_OFF_EMOJI }),
          ctx.t("commands:configs.config.welcome.channel.id", { id: welcome.channel.id ? `<#${welcome.channel.id}>` : ctx.t("commands:configs.config.welcome.channel.none") }),
          ctx.t("commands:configs.config.welcome.message.text", { text: welcome.message ? `\`${WelcomeMsg}\`` : ctx.t("commands:configs.config.welcome.message.none") }),
          ctx.t("commands:configs.config.welcome.embed", { embed: welcome.embed ? ctx.t("commands:configs.config.yes") : ctx.t("commands:configs.config.not") }),
          ctx.t("commands:configs.config.welcome.private", { private: welcome.private.on ? ctx.t("commands:configs.config.yes") : ctx.t("commands:configs.config.not") }),          
          ctx.t("commands:configs.config.welcome.use", { prefix }),
          ctx.t("commands:configs.config.leave.ctx"),
          ctx.t("commands:configs.config.leave.on", { on: leave.on ? Constants.SWITCH_ON_EMOJI : Constants.SWITCH_OFF_EMOJI }),
          ctx.t("commands:configs.config.leave.channel.id", { id: leave.channel.id ? `<#${leave.channel.id}>` : ctx.t("commands:configs.config.leave.channel.none") }),
          ctx.t("commands:configs.config.leave.message.text", { text: leave.message ?`\`${leave.message}\`` : ctx.t("commands:configs.config.leave.message.none") }),
          ctx.t("commands:configs.config.leave.embed", { embed: leave.embed ? ctx.t("commands:configs.config.yes") : ctx.t("commands:configs.config.not") }),
          ctx.t("commands:configs.config.leave.private", { private: leave.private.on ? ctx.t("commands:configs.config.yes") : ctx.t("commands:configs.config.not") }),          
          ctx.t("commands:configs.config.leave.use", { prefix }),
          ctx.t("commands:configs.config.prefix.ctx"),
          ctx.t("commands:configs.config.prefix.pfx", { prefix }),
          ctx.t("commands:configs.config.prefix.use", { prefix }),
          ctx.t("commands:configs.config.language.ctx"),
          ctx.t("commands:configs.config.language.lng", { language: language.replace(/pt/g, "Português").replace(/en/g, "English") }),
          ctx.t("commands:configs.config.language.use", { prefix })
        ].join("\n"))        
        .setThumbnail(this.client.user.displayAvatarURL())
    )
  } 
}