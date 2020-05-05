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
    
    if(!query) return ctx.channel.send(new DiscordEmbed().setColor(Colors.hex.warning).setDescription(ctx.t("commands:prefix.set.noArgs", { author: ctx.author.username })));
    if(query.length > 3) return ctx.channel.send(new DiscordEmbed().setColor(Colors.hex.error).setDescription(ctx.t("commands:prefix.set.prefixLimit", { author: ctx.author.username })));
    
    await this.client.controllers.config.prefix(ctx.guild.id, query);    
    
    return ctx.channel.send(new DiscordEmbed().setColor(Colors.hex.success).setDescription(ctx.t("commands:prefix.set.saved", { query })));
  }
}