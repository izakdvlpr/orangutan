import { DiscordClient, Command, CommandContext } from "../../";

import { Message } from "discord.js";

export default class BlacklistUnBan extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "blacklist";
    this.aliases = ["desbanir"];
    this.usage = "[userId]";
    this.category = "config";         
  }     
  
  public async command(ctx: CommandContext, args: string[]): Promise<Message> {    
    const input = args.join(" ");    
    const user = this.client.users.cache.find(u => u.id.includes(args[0].replace(/<|#|>/g, ""))) || this.client.users.cache.get(args[0]) || this.client.users.cache.find(u => u.username.toLowerCase().includes(args[0].toLowerCase())) || this.client.users.cache.find(u => u.tag.toLowerCase().includes(args[0].toLowerCase())) || false;
    
    if(!input) return ctx.channel.send(ctx.t("commands:blacklist.unban.noArgs", { user: ctx.author.username }));
    if(!user) return ctx.channel.send(ctx.t("commands:blacklist.unban.userNotFound", { user: ctx.author.username }));        
        
    await this.client.controllers.developer.unblacklist(user.id);
    
    return ctx.channel.send(ctx.t("commands:blacklist.unban.unbannedUser", { user: ctx.author.username, target: user.tag }));    
  }
}