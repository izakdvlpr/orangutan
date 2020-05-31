import { DiscordClient, DiscordEmbed, Command, CommandContext, Constants } from "../../";

import { Message } from "discord.js";

export default class ConfigsCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["cfgs", "settings", "status"];    
    this.category = "config";
    this.permissions = { client: [], user: ["MANAGE_GUILD"] };
  }
  
  public async command(ctx: CommandContext): Promise<void> {        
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
      
    await this.reactAllEmojis(ctx, embedMenu);
  }
  
  private async reactAllEmojis(ctx: CommandContext, embedMenu): Promise<void> {
    const { config }: any = await this.client.database.guilds.get(ctx.guild.id, "config");
    
    return ctx.channel.send(embedMenu).then(async msg => {
      await msg.react(Constants.AUTOROLE_EMOJI);
      await msg.react(Constants.COUNTER_EMOJI);
      await msg.react(Constants.WELCOME_EMOJI);
      await msg.react(Constants.LEAVE_EMOJI);
      await msg.react(Constants.PREFIX_EMOJI);
      await msg.react(Constants.LANGUAGE_EMOJI);
      
      await this.moduleAutoRole(ctx, msg, config.autorole, embedMenu);
      await this.moduleCounter(ctx, msg, config.counter, embedMenu);
      await this.moduleWelcome(ctx, msg, config.welcome, embedMenu);
      await this.moduleLeave(ctx, msg, config.leave, embedMenu);
      await this.modulePrefix(ctx, msg, config.prefix, embedMenu);
      await this.moduleLanguage(ctx, msg, config.language, embedMenu);
    });  
  }
  
  private async reactBack(ctx: CommandContext, message: Message, embedMenu, emoji: string | any, embedModule): Promise<void> {    
    message.createReactionCollector((react, user) => (
      (react.emoji.name === emoji) && (user.id === ctx.author.id)
    )).on("collect", async () => {
      await message.delete();      
      return ctx.channel.send(embedModule).then(async msg => {
        await msg.react(Constants.BACK_EMOJI);
        
        msg.createReactionCollector((react, user) => (
          (react.emoji.name === Constants.BACK_EMOJI) && (user.id === ctx.author.id)
        )).on("collect", async () => {
          await msg.delete();      
          await this.reactAllEmojis(ctx, embedMenu)
        });
      });
    });
  }
  
  private async moduleAutoRole(ctx: CommandContext, msg: Message, autorole, embedMenu): Promise<void> {
    const embedAutoRole = new DiscordEmbed()
      .setAuthor(ctx.t("commands:configs.module.autorole.ctx"), this.client.user.displayAvatarURL())
      .setDescription([
        ctx.t("commands:configs.module.autorole.on", { on: autorole.on ? Constants.SWITCH_ON_EMOJI : Constants.SWITCH_OFF_EMOJI }),
        ctx.t("commands:configs.module.autorole.role.id", { id: autorole.id ? autorole.id : ctx.t("commands:configs.module.autorole.role.none") }),
      ].join("\n"))
      .setFooter(ctx.t("commands:configs.module.autorole.howtouse", { prefix: ctx.prefix }));
    
    await this.reactBack(ctx, msg, embedMenu, Constants.AUTOROLE_EMOJI, embedAutoRole);
  }
  
  private async moduleCounter(ctx: CommandContext, msg: Message, counter, embedMenu): Promise<void> {
    const embedCounter= new DiscordEmbed()
      .setAuthor(ctx.t("commands:configs.module.counter.ctx"), this.client.user.displayAvatarURL())
      .setDescription([
        ctx.t("commands:configs.module.counter.on", { on: counter.on ? Constants.SWITCH_ON_EMOJI : Constants.SWITCH_OFF_EMOJI }),
        ctx.t("commands:configs.module.counter.channel.id", { id: counter.id ? counter.id : ctx.t("commands:configs.module.counter.channel.none") }),
      ].join("\n"))
      .setFooter(ctx.t("commands:configs.module.counter.howtouse", { prefix: ctx.prefix }));
    
    await this.reactBack(ctx, msg, embedMenu, Constants.COUNTER_EMOJI, embedCounter);
  }
  
  private async moduleWelcome(ctx: CommandContext, msg: Message, welcome, embedMenu): Promise<void> {        
    const embedWelcome = new DiscordEmbed()
      .setAuthor(ctx.t("commands:configs.module.welcome.ctx"), this.client.user.displayAvatarURL())
      .setDescription([
        ctx.t("commands:configs.module.welcome.on", { on: welcome.on ? Constants.SWITCH_ON_EMOJI : Constants.SWITCH_OFF_EMOJI }),
        ctx.t("commands:configs.module.welcome.channel.id", { id: welcome.id ? welcome.id : ctx.t("commands:configs.module.welcome.channel.none") }),
        ctx.t("commands:configs.module.welcome.message.text", { text: welcome.message ? `\`${welcome.message.slice(0, 20)}...\`` : ctx.t("commands:configs.module.welcome.message.none") }),
        ctx.t("commands:configs.module.welcome.embed", { embed: welcome.embed ? ctx.t("commands:configs.config.yes") : ctx.t("commands:configs.config.not") }),
        ctx.t("commands:configs.module.welcome.private", { private: welcome.private.on ? ctx.t("commands:configs.module.yes") : ctx.t("commands:configs.module.not") }),
      ].join("\n"))
      .setFooter(ctx.t("commands:configs.module.welcome.howtouse", { prefix: ctx.prefix }));
    
    await this.reactBack(ctx, msg, embedMenu, Constants.WELCOME_EMOJI, embedWelcome);
  }
  
  private async moduleLeave(ctx: CommandContext, msg: Message, leave, embedMenu): Promise<void> {        
    const embedleave = new DiscordEmbed()
      .setAuthor(ctx.t("commands:configs.module.leave.ctx"), this.client.user.displayAvatarURL())
      .setDescription([
        ctx.t("commands:configs.module.leave.on", { on: leave.on ? Constants.SWITCH_ON_EMOJI : Constants.SWITCH_OFF_EMOJI }),
        ctx.t("commands:configs.module.leave.channel.id", { id: leave.id ? leave.id : ctx.t("commands:configs.module.leave.channel.none") }),
        ctx.t("commands:configs.module.leave.message.text", { text: leave.message ? `\`${leave.message.slice(0, 20)}...\`` : ctx.t("commands:configs.module.leave.message.none") }),
        ctx.t("commands:configs.module.leave.embed", { embed: leave.embed ? ctx.t("commands:configs.config.yes") : ctx.t("commands:configs.config.not") }),
        ctx.t("commands:configs.module.leave.private", { private: leave.private.on ? ctx.t("commands:configs.module.yes") : ctx.t("commands:configs.module.not") }),
      ].join("\n"))
      .setFooter(ctx.t("commands:configs.module.leave.howtouse", { prefix: ctx.prefix }));
    
    await this.reactBack(ctx, msg, embedMenu, Constants.LEAVE_EMOJI, embedleave);
  }
  
  private async modulePrefix(ctx: CommandContext, msg: Message, prefix, embedMenu): Promise<void> {        
    const embedPrefix = new DiscordEmbed()
      .setAuthor(ctx.t("commands:configs.module.prefix.ctx"), this.client.user.displayAvatarURL())
      .setDescription(ctx.t("commands:configs.module.prefix.pfx", { prefix }))
      .setFooter(ctx.t("commands:configs.module.prefix.howtouse", { prefix }));
    
    await this.reactBack(ctx, msg, embedMenu, Constants.PREFIX_EMOJI, embedPrefix);
  }
  
  private async moduleLanguage(ctx: CommandContext, msg: Message, language, embedMenu): Promise<void> {        
    const embedLanguage = new DiscordEmbed()
      .setAuthor(ctx.t("commands:configs.module.language.ctx"), this.client.user.displayAvatarURL())
      .setDescription([
        ctx.t("commands:configs.module.language.lng", { language: language.replace(/pt/g, ctx.t(`commands:configs.module.language.languages.${language}`)).replace(/en/g, ctx.t(`commands:configs.module.language.languages.${language}`)) }),        
      ].join("\n"))
      .setFooter(ctx.t("commands:configs.module.language.howtouse", { prefix: ctx.prefix }));
    
    await this.reactBack(ctx, msg, embedMenu, Constants.LANGUAGE_EMOJI, embedLanguage);
  }  
}
