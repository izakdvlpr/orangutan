import { DiscordClient, DiscordEmbed, Command, CommandContext, Colors } from "../../";

export default class PrefixSet extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "prefix";
    this.aliases = ["setar"];
    this.usage = "<prefix>"
    this.category = "config";
    this.description = "Defina meu prefixo do jeito que quiser."  
  }     
  
  public async command(ctx: CommandContext, args: string[]) {    
    const query = args.join(" ");
    
    if(!query) return ctx.channel.send(new DiscordEmbed().setColor(Colors.hex.warning).setDescription(`**${ctx.author.username}**, insira meu novo prefixo.`).setFooter(`Para mais informações use: ${ctx.prefix + "help" + " " + this.name}`));
    if(query.length > 3) return ctx.channel.send(new DiscordEmbed().setColor(Colors.hex.error).setDescription(`**${ctx.author.username}**, o prefix que você escreveu é maior do que \`3\` caractéres, tente novamente.`));
    
    await this.client.controllers.config.prefix(ctx.guild.id, query);    
    
    return ctx.channel.send(new DiscordEmbed().setColor(Colors.hex.success).setDescription(`Meu prefixo foi alterado para: \`${query}\`. Agora só irei responder por ele.`));
  }
}