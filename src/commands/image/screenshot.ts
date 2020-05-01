import { DiscordClient, DiscordEmbed, Command, CommandContext, Colors } from "../../";

import { MessageAttachment } from "discord.js";

export default class ScreenShotCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["ss"];    
    this.category = "developer";
    this.usage = "<link>";
    this.description = "Tire screenshots de um site.";        
  }  
  
  public async command(ctx: CommandContext, args: string[]) {
    const query = args.join(" ");    
    const buffer = await this.getScreenShot(ctx, (
      query.startsWith("http://") || query.startsWith("https://")
    ) ? query : `http://${query}`);
    
    if(!query) return ctx.channel.send(
      new DiscordEmbed()
        .setColor(Colors.hex.error)
        .setDescription(`**${ctx.author.username}**, você precisa por um site válido.`)
        .setFooter(`Para mais informações use: ${ctx.prefix + "help" + " " + this.name}`)
    );
    
    if(buffer === "INVALID_URL") {
      return ctx.channel.send(
        new DiscordEmbed()
          .setColor(Colors.hex.error)
          .setDescription(`**${ctx.author.username}**, está URL é inválida.`)
      )
    }
    
    const attachment = new MessageAttachment(buffer, "screenshot.png");
    
    return ctx.channel.send(attachment)
  }     
}