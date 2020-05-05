import { DiscordClient, Command, CommandContext } from "../..";

export default class BlacklistBan extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "blacklist";
    this.aliases = ["banir"];
    this.usage = "[userId]";
    this.category = "config";     
    this.description = "Seta o usuário que perderá os meus privilégios.";
  }     
  
  public async command(ctx: CommandContext, args: string[]) {    
    const query = args.join(" ");
    const reason = args.slice(1).join(" ");
    const user = await this.getUser(ctx, args, false);
    const userVerify = await this.client.database.users.verify(user.id);
    const userDefined: any = await this.client.database.users.get(user.id, "blacklisted developer");
    
    if(!query) return ctx.channel.send(ctx.t("commands:blacklist.ban.noArgs", { user: ctx.author.username }));
    if(!user) return ctx.channel.send(ctx.t("commands:blacklist.ban.userNotFound", { user: ctx.author.username }));
    if(!userVerify) return ctx.channel.send(ctx.t("commands:blacklist.ban.userNotVerify", { user: ctx.author.username }));
    if(userDefined.blacklisted.blacklister === true) return ctx.channel.send(ctx.t("commands:blacklist.ban.bannedBefore", { user: ctx.author.username }));
    if(userDefined.developer === true) return ctx.channel.send(ctx.t("commands:blacklist.ban.userIsDev", { user: ctx.author.username }));
    if(!reason) return ctx.channel.send(ctx.t("commands:blacklist.ban.noReason", { user: ctx.author.username }))
                
    await this.client.controllers.developer.blacklist(user.id, reason);
    
    return ctx.channel.send(ctx.t("commands:blacklist.ban.userBanned", { user: ctx.author.username, target: user.username }));
  }
}