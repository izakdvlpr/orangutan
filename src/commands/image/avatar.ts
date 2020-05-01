import { DiscordClient, Command, CommandContext, CanvasTemplates } from "../../";

import { MessageAttachment } from "discord.js";

export default class AvatarCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["pic", "picture", "usericon"];    
    this.category = "developer";
    this.usage = "[mention|ID|name]"
    this.description = "Veja o avatar de alguem."    
  }
  
  public async command(ctx: CommandContext, args: string[]): Promise<void> {
    const user = await this.getUser(ctx, args, true);
    const buffer = await CanvasTemplates.avatar(user.displayAvatarURL({ dynamic: true, format: "png" }));    
        
    let avatar: any = {
      type: false,
      buffer: false,
    }

    if(user.displayAvatarURL({ format: "png" }) && user.displayAvatarURL({ format: "gif" }).endsWith(".gif")) {
      avatar.type = "gif"
      avatar.buffer = user.displayAvatarURL
    } else {
      avatar.type = "png"
      avatar.buffer = buffer
    }
    
    const attachment = new MessageAttachment(avatar.buffer, `${user.username}.${avatar.type}`);
    
    ctx.channel.send(attachment);
  } 
}