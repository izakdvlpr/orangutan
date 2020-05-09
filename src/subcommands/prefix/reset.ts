import { DiscordClient, DiscordEmbed, Command, CommandContext, Colors } from "../../";

export default class PrefixReset extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "prefix";
    this.aliases = ["resetar"];    
    this.category = "config";    
  }     
  
  public async command(ctx: CommandContext) {            
    await this.client.controllers.config.prefix(ctx.guild.id, process.env.DEFAULT_PREFIX);
    
    return ctx.channel.send(new DiscordEmbed().setColor(Colors.hex.success).setDescription(ctx.t("commands:prefix.reset.saved")));
  }
}