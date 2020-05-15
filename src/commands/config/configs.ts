import { DiscordClient, DiscordEmbed, Command, CommandContext, Constants } from "../../";

export default class ConfigsCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["cfgs", "settings", "status"];    
    this.category = "config";
    this.permissions = { client: [], user: ["MANAGE_GUILD"] };
  }
  
  public async command(ctx: CommandContext) {
    const { config: { autorole, counter, welcome, leave, prefix, language } }: any = await this.client.database.guilds.get(ctx.guild.id, "config");
        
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
          ctx.t("commands:configs.config.welcome.channel.id", { id: `<#${welcome.channel.id}>` || ctx.t("commands:configs.config.welcome.channel.none") }),
          ctx.t("commands:configs.config.welcome.message.text", { text: welcome.message || ctx.t("commands:configs.config.welcome.message.none") }),
          ctx.t("commands:configs.config.welcome.embed", { embed: welcome.embed ? ctx.t("commands:configs.config.yes") : ctx.t("commands:configs.config.not") }),
          ctx.t("commands:configs.config.welcome.private", { private: welcome.private ? ctx.t("commands:configs.config.yes") : ctx.t("commands:configs.config.not") }),          
          ctx.t("commands:configs.config.welcome.use", { prefix }),
          ctx.t("commands:configs.config.leave.ctx"),
          ctx.t("commands:configs.config.leave.on", { on: leave.on ? Constants.SWITCH_ON_EMOJI : Constants.SWITCH_OFF_EMOJI }),
          ctx.t("commands:configs.config.leave.channel.id", { id: `<#${leave.channel.id}>` || ctx.t("commands:configs.config.leave.channel.none") }),
          ctx.t("commands:configs.config.leave.message.text", { text: leave.message || ctx.t("commands:configs.config.leave.message.none") }),
          ctx.t("commands:configs.config.leave.embed", { embed: leave.embed ? ctx.t("commands:configs.config.yes") : ctx.t("commands:configs.config.not") }),
          ctx.t("commands:configs.config.leave.private", { private: leave.private ? ctx.t("commands:configs.config.yes") : ctx.t("commands:configs.config.not") }),          
          ctx.t("commands:configs.config.leave.use", { prefix }),
          ctx.t("commands:configs.config.prefix.ctx"),
          ctx.t("commands:configs.config.prefix.pfx", { prefix }),
          ctx.t("commands:configs.config.prefix.use", { prefix }),
          ctx.t("commands:configs.config.language.ctx"),
          ctx.t("commands:configs.config.language.lng", { language }),
          ctx.t("commands:configs.config.language.use", { prefix })
        ].join("\n"))        
        .setThumbnail(this.client.user.displayAvatarURL())
    )
  } 
}