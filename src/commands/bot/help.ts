import { DiscordClient, DiscordEmbed, Command, CommandContext } from "@base";

export default class HelpCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["h", "commands", "ajuda"];    
    this.category = "bot";    
    this.usage = "[commandName]";
  }
  public async command(ctx: CommandContext, args: string[]) {      
    const embed = new DiscordEmbed();    
    const command = args[0] ? this.client.commands
      .filter(cmd => cmd.category !== "Developer")
      .find(cmd => cmd.name.toLowerCase() === args[0].toLowerCase() ||
        cmd.aliases && cmd.aliases.includes(args[0].toLowerCase())
      ) : false;
      
    if(command) {
      const { usages }: any = await this.client.database.commands.get(command.name, "usages");
      const subcommands = this.client.commands.get(command.name).subCommands;
      
      if(args[1] && subcommands.find(s => 
        s.name.toLowerCase() === args[1].toLowerCase() || 
        s.aliases.includes(args[1].toLowerCase())
      )) {
        const subcommand = subcommands.find(s => 
          s.name.toLowerCase() === args[1].toLowerCase() ||
          s.aliases.includes(args[1].toLowerCase()
        ));
        
        return ctx.channel.send(`${subcommand.name}`)  
      }
      
      return ctx.channel.send(
        embed
          .setTitle(ctx.t("commands:help.title", { name: command.name }))
          .setDescription([
            ctx.t("commands:help.command.description.ctx", { description: ctx.t(`description:commands.${command.name}`) || ctx.t("commands:help.command.description.none") }),
            ctx.t("commands:help.command.name", { name: command.name ? command.name : null }),
            ctx.t("commands:help.command.category", { category: ctx.t(`categories:${command.category}`) ? ctx.t(`categories:${command.category}`) : null }),
            ctx.t("commands:help.command.aliases.ctx", { aliases: command.aliases.length ?  command.aliases.map((aliases) => `\`${aliases}\``).join(", ") : ctx.t("commands:help.command.aliases.none") }),
            ctx.t("commands:help.command.subcommands.ctx"),
            ctx.t("commands:help.command.usages", { usages: Number(usages).toLocaleString() })
          ].join("\n"))
          .setThumbnail(this.client.user.avatarURL())        
      )      
    }
    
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
          .setDescription(ctx.t("commands:help.description", { prefix: ctx.prefix }))
          .addField(`**${ctx.t(`categories:${category}`)}** [**${validCommands.filter((c) => c.category === category).size}**]:`, commands)
          .setFooter(ctx.t("commands:help.footer", { prefix: ctx.prefix }))
          .setThumbnail(this.client.user.avatarURL())
      });
    
    return ctx.channel.send(embed);         
  } 
}