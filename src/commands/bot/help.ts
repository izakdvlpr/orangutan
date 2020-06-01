import { DiscordClient, DiscordEmbed, Command, CommandContext } from "@base";

export default class HelpCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["h", "commands", "ajuda"];    
    this.category = "bot";    
    this.usage = "[commandName]";
  }
  
  public async command(ctx: CommandContext, args: string[]): Promise<any> { 
    const embed = new DiscordEmbed();
    const command = args[0] ? this.client.commands.filter(cmd => cmd.category !== "Developer").find(cmd => cmd.name.toLowerCase() === args[0].toLowerCase() || cmd.aliases && cmd.aliases.includes(args[0].toLowerCase())) : false;
      
    if(command) return this.commandHelp(ctx, command, args)    
    
    const validCommands = this.client.commands.filter(c => !(c.category === "developer"));
    const categories = validCommands.map(c => c.category).filter((v, i, a) => a.indexOf(v) === i);
    
    categories
      .sort((a, b) => ctx.t(`categories:${a}`)
      .localeCompare(ctx.t(`categories:${b}`)))
      .forEach(category => {        
        const commands = validCommands
          .filter(c => c.category === category)
          .sort((a, b) => a.name.localeCompare(b.name))
          .map(c => `\`${c.name}\``)
          .join(" **|** ");
        
        return embed
          .setAuthor(this.client.user.username, this.client.user.avatarURL())
          .setDescription([
            ctx.t("commands:help.description", { prefix: ctx.prefix }),
            " ",
            ctx.t("errors:helpSubCommand.support", { link: process.env.SUPPORT_LINK })
          ].join("\n"))
          .addField(`**${ctx.t(`categories:${category}`)}** [**${validCommands.filter((c) => c.category === category).size}**]:`, commands)
          .setFooter(ctx.t("commands:help.footer", { prefix: ctx.prefix }))
          .setThumbnail(this.client.user.avatarURL())        
      });        
      
    return ctx.channel.send(embed);
  }
  
  private async commandHelp(ctx, command, args) {
    const { name, aliases, category, subCommandsOnly, guildOnly } = command;
    const { usages }: any = await this.client.database.commands.get(name, "usages");
    
    const subcommands = this.client.commands.get(command.name).subCommands;
    
    const getUsage = (cmd, subcommand = false) => {
      if(subcommand)  {
        return `\`${ctx.prefix + name} ${cmd.name}\``
      } else {
        return `\`${ctx.prefix + name}\``
      }
    }
    
    if(args[1] && subcommands.find(s => 
      s.name.toLowerCase() === args[1].toLowerCase() || 
      s.aliases.includes(args[1].toLowerCase())
    )) {
      const subcommand = subcommands.find(s => 
        s.name.toLowerCase() === args[1].toLowerCase() ||
        s.aliases.includes(args[1].toLowerCase()
      ));
      
      return ctx.channel.send(
        new DiscordEmbed()
          .setAuthor(subcommand.name ? `${name} ${subcommand.name}` : null, this.client.user.avatarURL())
          .setDescription([
            ctx.t("commands:help.command.description.ctx", { description: ctx.t(`description:subcommands.${name}.${subcommand.name}`) || ctx.t("commands:help.command.description.none") }),
            " ",
            ctx.t("commands:help.command.usage.ctx", { usage: getUsage(subcommand, true) || ctx.t("commands:help.command.usage.none") }),
            ctx.t("commands:help.command.aliases.ctx", { aliases: subcommand.aliases.length ?  subcommand.aliases.map((aliases) => `\`${aliases}\``).join(" **|** ") : ctx.t("commands:help.command.aliases.none") }),
          ].join("\n"))
          .setThumbnail(this.client.user.avatarURL())
      )  
    }
    
    return ctx.channel.send(
      new DiscordEmbed()
        .setAuthor(name ? name : null, this.client.user.avatarURL())          
        .setDescription([
          ctx.t("commands:help.command.description.ctx", { description: ctx.t(`description:commands.${name}`) || ctx.t("commands:help.command.description.none") }),
          " ",
          ctx.t("commands:help.command.usage.ctx", { usage: getUsage(command) || ctx.t("commands:help.command.usage.none") }),
          ctx.t("commands:help.command.category", { category: ctx.t(`categories:${category}`) ? ctx.t(`categories:${category}`) : null }),
          ctx.t("commands:help.command.needGuild.ctx", { guildOnly: guildOnly ? ctx.t("commands:help.command.needGuild.true") : ctx.t("commands:help.command.needGuild.false") }),            
          ctx.t("commands:help.command.aliases.ctx", { aliases: aliases.length ?  aliases.map((aliases) => `\`${aliases}\``).join(" **|** ") : ctx.t("commands:help.command.aliases.none") }),
          ctx.t("commands:help.command.subcommands.ctx", { subcommands: subcommands.map(cmd => `\`${cmd.name}\``).join(" **|** ") || ctx.t("commands:help.command.subcommands.none") }),
          ctx.t("commands:help.command.usages", { usages: Number(usages).toLocaleString() })
        ].join("\n"))
        .setFooter(subCommandsOnly ? ctx.t("commands:help.command.subcommands.usage", { prefix: ctx.prefix, name: name }) : " ")
        .setThumbnail(this.client.user.avatarURL())
    ) 
  }     
}