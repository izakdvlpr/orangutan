import { DiscordClient, Command, CommandContext } from "../..";

export default class BlacklistUnBan extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "blacklist";
    this.aliases = ["desbanir"];
    this.usage = "[userId]";
    this.category = "config";     
    this.description = "Perdoa um usuário e o mesmo volta a ter privilégios.";
  }     
  
  public async command(ctx: CommandContext, args: string[]) {    
    const query = args.join(" ");    
    const user = await this.getUser(ctx, args, false);
    const userVerify = await this.client.database.users.verify(user.id);    
    
    if(!query) return ctx.channel.send(ctx.t("commands:blacklist.unban.noArgs", { user: ctx.author.username }));
    if(!user) return ctx.channel.send(ctx.t("commands:blacklist.unban.userNotFound", { user: ctx.author.username }));
    if(!userVerify) return ctx.channel.send(ctx.t("commands:blacklist.unban.userNotVerify", { user: ctx.author.username }));    
        
    await this.client.controllers.developer.unblacklist(user.id);
    
    return ctx.channel.send(ctx.t("commands:blacklist.unban.unbannedUser", { user: ctx.author.username, target: user.username }));    
  }
}