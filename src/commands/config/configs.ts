import { DiscordClient, DiscordEmbed, Command, CommandContext, Constants } from "../../";

import { Message, User } from "discord.js";

interface IModuleAutorole {
  on: boolean;
  id: string;
}

interface IModuleCounter {
  on: boolean;
  id: string;
}

interface IModuleWelcome {
  on: boolean;
  channel: {
    on: boolean,
    id: string
  };
  private: {
    on: boolean
  };
  message: string;
  embed: boolean;
}

interface IModuleLeave {
  on: boolean;
  channel: {
    on: boolean,
    id: string
  };
  private: {
    on: boolean
  };
  message: string;
  embed: boolean;
}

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
        ctx.t("commands:configs.menu.autorole", { emoji: Constants.EMOJIS.ADMINISTRATOR.content }),
        ctx.t("commands:configs.menu.counter", { emoji: Constants.EMOJIS.CALENDAR.content }),
        ctx.t("commands:configs.menu.welcome", { emoji: Constants.EMOJIS.IMPORT.content }),
        ctx.t("commands:configs.menu.leave", { emoji: Constants.EMOJIS.EXPORT.content }),
        ctx.t("commands:configs.menu.prefix", { emoji: Constants.EMOJIS.BOT.content }),
        ctx.t("commands:configs.menu.language", { emoji: Constants.EMOJIS.LANGUAGE.content }),
      ].join("\n"));
      
    await this.reactAllEmojis(ctx, embedMenu);
  }
  
  private async reactAllEmojis(ctx: CommandContext, embedMenu): Promise<void> {
    const { config }: any = await this.client.database.guilds.get(ctx.guild.id, "config");
    
    return ctx.channel.send(embedMenu).then(async msg => {
      await msg.react(Constants.EMOJIS.ADMINISTRATOR.id);
      await msg.react(Constants.EMOJIS.CALENDAR.id);
      await msg.react(Constants.EMOJIS.IMPORT.id);
      await msg.react(Constants.EMOJIS.EXPORT.id);
      await msg.react(Constants.EMOJIS.BOT.id);
      await msg.react(Constants.EMOJIS.LANGUAGE.id);
      
      await this.moduleAutoRole(ctx, msg, config.autorole, embedMenu);
      await this.moduleCounter(ctx, msg, config.counter, embedMenu);
      await this.moduleWelcome(ctx, msg, config.welcome, embedMenu);
      await this.moduleLeave(ctx, msg, config.leave, embedMenu);
      await this.modulePrefix(ctx, msg, config.prefix, embedMenu);
      await this.moduleLanguage(ctx, msg, config.language, embedMenu);
    });          
  }
    
  private async reactBack(ctx: CommandContext, message: Message, embedMenu, emoji: string | any, embedModule): Promise<void> {    
    const selectEmoji = (react, user: User) => ((react.emoji.id === emoji) && (user.id === ctx.author.id));        
    const messageSelectEmoji = message.createReactionCollector(selectEmoji, { time: 60000 });  
      
    messageSelectEmoji.on("collect", async () => {
      await message.delete();            
            
      return ctx.channel.send(embedModule).then(async msg => {
        await msg.react(Constants.EMOJIS.ARROW_LEFT.id);                

        const returnMenu = (react, user: User) => ((react.emoji.id === Constants.EMOJIS.ARROW_LEFT.id) && (user.id === ctx.author.id));
        const messageReturnMenu = msg.createReactionCollector(returnMenu, { time: 60000 });              
                
        messageReturnMenu.on("collect", async () => {
          await msg.delete();      
          await this.reactAllEmojis(ctx, embedMenu);
        });
      });
    });  
    
    messageSelectEmoji.on("end", async () => {
      await message.delete();
      await ctx.message.react(Constants.EMOJIS.FOXY.id);
    });
  }
  
  private async moduleAutoRole(ctx: CommandContext, msg: Message, autorole: IModuleAutorole, embedMenu): Promise<void> {
    const embedAutoRole = new DiscordEmbed()
      .setTitle(ctx.t("commands:configs.module.autorole.ctx", { emoji: Constants.EMOJIS.ADMINISTRATOR.content }))
      .setDescription([
        ctx.t("commands:configs.module.autorole.on", { on: autorole.on ? Constants.EMOJIS.SWITCH_ON.content : Constants.EMOJIS.SWITCH_OFF.content }),
        ctx.t("commands:configs.module.autorole.role.id", { id: autorole.id ? autorole.id : ctx.t("commands:configs.module.autorole.role.none") }),
      ].join("\n"))
      .setFooter(ctx.t("commands:configs.module.autorole.howtouse", { prefix: ctx.prefix }));
    
    await this.reactBack(ctx, msg, embedMenu, Constants.EMOJIS.ADMINISTRATOR.id, embedAutoRole);
  }
  
  private async moduleCounter(ctx: CommandContext, msg: Message, counter: IModuleCounter, embedMenu): Promise<void> {
    const embedCounter= new DiscordEmbed()
      .setTitle(ctx.t("commands:configs.module.counter.ctx", { emoji: Constants.EMOJIS.CALENDAR.content }))      
      .setDescription([
        ctx.t("commands:configs.module.counter.on", { on: counter.on ? Constants.EMOJIS.SWITCH_ON.content : Constants.EMOJIS.SWITCH_OFF.content }),
        ctx.t("commands:configs.module.counter.channel.id", { id: counter.id ? counter.id : ctx.t("commands:configs.module.counter.channel.none") }),
      ].join("\n"))
      .setFooter(ctx.t("commands:configs.module.counter.howtouse", { prefix: ctx.prefix }));
    
    await this.reactBack(ctx, msg, embedMenu, Constants.EMOJIS.CALENDAR.id, embedCounter);
  }
  
  private async moduleWelcome(ctx: CommandContext, msg: Message, welcome: IModuleWelcome, embedMenu): Promise<void> {        
    const embedWelcome = new DiscordEmbed()
      .setTitle(ctx.t("commands:configs.module.welcome.ctx", { emoji: Constants.EMOJIS.IMPORT.content }))
      .setDescription([
        ctx.t("commands:configs.module.welcome.on", { on: welcome.on ? Constants.EMOJIS.SWITCH_ON.content : Constants.EMOJIS.SWITCH_OFF.content }),
        ctx.t("commands:configs.module.welcome.channel.id", { id: welcome.channel.id ? `<#${welcome.channel.id}>` : ctx.t("commands:configs.module.welcome.channel.none") }),
        ctx.t("commands:configs.module.welcome.message.text", { text: welcome.message ? `\`\`\`\n${welcome.message}\`\`\`` : ctx.t("commands:configs.module.welcome.message.none") }),
        ctx.t("commands:configs.module.welcome.embed", { embed: welcome.embed ? ctx.t("commands:configs.module.yes") : ctx.t("commands:configs.module.not") }),
        ctx.t("commands:configs.module.welcome.private", { private: welcome.private.on ? ctx.t("commands:configs.module.yes") : ctx.t("commands:configs.module.not") }),
      ].join("\n"))
      .setFooter(ctx.t("commands:configs.module.welcome.howtouse", { prefix: ctx.prefix }));
    
    await this.reactBack(ctx, msg, embedMenu, Constants.EMOJIS.IMPORT.id, embedWelcome);    
  }
  
  private async moduleLeave(ctx: CommandContext, msg: Message, leave: IModuleLeave, embedMenu): Promise<void> {        
    const embedleave = new DiscordEmbed()
    .setTitle(ctx.t("commands:configs.module.leave.ctx", { emoji: Constants.EMOJIS.EXPORT.content }))
      .setDescription([
        ctx.t("commands:configs.module.leave.on", { on: leave.on ? Constants.EMOJIS.SWITCH_ON.content : Constants.EMOJIS.SWITCH_OFF.content }),
        ctx.t("commands:configs.module.leave.channel.id", { id: leave.channel.id ? `<#${leave.channel.id}>` : ctx.t("commands:configs.module.leave.channel.none") }),
        ctx.t("commands:configs.module.leave.message.text", { text: leave.message ? `\`\`\`\n${leave.message}\`\`\`` : ctx.t("commands:configs.module.leave.message.none") }),
        ctx.t("commands:configs.module.leave.embed", { embed: leave.embed ? ctx.t("commands:configs.module.yes") : ctx.t("commands:configs.module.not") }),
        ctx.t("commands:configs.module.leave.private", { private: leave.private.on ? ctx.t("commands:configs.module.yes") : ctx.t("commands:configs.module.not") }),
      ].join("\n"))
      .setFooter(ctx.t("commands:configs.module.leave.howtouse", { prefix: ctx.prefix }));
    
    await this.reactBack(ctx, msg, embedMenu, Constants.EMOJIS.EXPORT.id, embedleave);
  }
  
  private async modulePrefix(ctx: CommandContext, msg: Message, prefix: string, embedMenu): Promise<void> {        
    const embedPrefix = new DiscordEmbed()
      .setTitle(ctx.t("commands:configs.module.prefix.ctx", { emoji: Constants.EMOJIS.BOT.content }))
      .setDescription(ctx.t("commands:configs.module.prefix.pfx", { prefix }))
      .setFooter(ctx.t("commands:configs.module.prefix.howtouse", { prefix }));
    
    await this.reactBack(ctx, msg, embedMenu, Constants.EMOJIS.BOT.id, embedPrefix);
  }
  
  private async moduleLanguage(ctx: CommandContext, msg: Message, language: string, embedMenu): Promise<void> {        
    const embedLanguage = new DiscordEmbed()
    .setTitle(ctx.t("commands:configs.module.language.ctx", { emoji: Constants.EMOJIS.LANGUAGE.content }))
      .setDescription([
        ctx.t("commands:configs.module.language.lng", { language: language.replace(/pt/g, ctx.t(`commands:configs.module.language.languages.${language}`)).replace(/en/g, ctx.t(`commands:configs.module.language.languages.${language}`)) }),        
      ].join("\n"))
      .setFooter(ctx.t("commands:configs.module.language.howtouse", { prefix: ctx.prefix }));
    
    await this.reactBack(ctx, msg, embedMenu, Constants.EMOJIS.LANGUAGE.id, embedLanguage);
  }  
}
