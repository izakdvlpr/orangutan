import { DiscordClient, Command, CommandContext } from "../../";

import { Message } from "discord.js";

export default class BlacklistBan extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "blacklist";
    this.aliases = ["banir"];
    this.usage = "[userId]";
    this.category = "config";    
  }     
  
  public async command(ctx: CommandContext, args: string[]): Promise<Message> {    
    const input = args.join(" ");
    const reason = args.slice(1).join(" ");
    
    const user = this.client.users.cache.find(u => u.id.includes(args[0].replace(/<|#|>/g, ""))) || this.client.users.cache.get(args[0]) || this.client.users.cache.find(u => u.username.toLowerCase().includes(args[0].toLowerCase())) || this.client.users.cache.find(u => u.tag.toLowerCase().includes(args[0].toLowerCase())) || false;
    
    if(!input) return ctx.channel.send(ctx.t("commands:blacklist.ban.noArgs", { user: ctx.author.username }));    
    if(user === false) return ctx.channel.send(ctx.t("commands:blacklist.ban.userNotFound", { user: ctx.author.username }));      
        
    const userDefined: any = await this.client.database.users.get(user.id, "blacklisted developer");
        
    if(userDefined.blacklisted.blacklister === true) return ctx.channel.send(ctx.t("commands:blacklist.ban.bannedBefore", { user: ctx.author.username }));
    if(userDefined.developer === true) return ctx.channel.send(ctx.t("commands:blacklist.ban.userIsDev", { user: ctx.author.username }));
    if(!reason) return ctx.channel.send(ctx.t("commands:blacklist.ban.noReason", { user: ctx.author.username }))
                
    await this.client.controllers.developer.blacklist(user.id, reason);
    
    return ctx.channel.send(ctx.t("commands:blacklist.ban.userBanned", { user: ctx.author.username, target: user.tag }));
  }
}