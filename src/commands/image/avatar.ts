import { DiscordClient, Command, CommandContext, CanvasTemplates } from "../../";

import { MessageAttachment } from "discord.js";

export default class AvatarCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["pic", "picture", "usericon"];    
    this.category = "image";
    this.usage = "[mention|ID|name]";    
  }
  
  public async command(ctx: CommandContext, args: string[]): Promise<void> {
    const user = this.client.users.cache.find(u => u.id.includes(args[0].replace(/<|#|>/g, ""))) || this.client.users.cache.get(args[0]) || this.client.users.cache.find(u => u.username.toLowerCase().includes(args[0].toLowerCase())) || this.client.users.cache.find(u => u.tag.toLowerCase().includes(args[0].toLowerCase())) || ctx.author;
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