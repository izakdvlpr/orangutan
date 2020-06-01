import { DiscordClient, Command, CommandContext } from "../../";

import { MessageAttachment, Message } from "discord.js";

export default class ScreenShotCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["ss"];
    this.category = "image";
    this.usage = "<link>";
  }  
  
  public async command(ctx: CommandContext, args: string[]): Promise<Message> {
    const input = args.join(" ");    
    const buffer = await this.getScreenShot((input.startsWith("http://") || input.startsWith("https://")) ? input : `http://${input}`);
    const attachment = new MessageAttachment(buffer, "screenshot.png");
    
    if(!input) return ctx.channel.send(ctx.t("commands:screenshot.noArgs", { user: ctx.author.username }));  
    if(buffer === "INVALID_URL") return ctx.channel.send(ctx.t("commands:screenshot.invalidUrl", { user: ctx.author.username }));        
    
    return ctx.channel.send(attachment)
  }     
}