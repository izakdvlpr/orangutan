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
    
    if(!query) return ctx.channel.send(`**${ctx.author.username}**, diga o usuários que perderá os privilégios.`);
    if(!user) return ctx.channel.send(`**${ctx.author.username}**, não consegui encontrar este usuário.`);
    if(!userVerify) return ctx.channel.send(`**${ctx.author.username}**, este usuário não foi registrado no banco de dados.`);
    if(userDefined.developer === true) return ctx.channel.send(`**${ctx.author.username}**, este usuário é um desenvolvedor.`);
    if(!reason) return ctx.channel.send(`**${ctx.author.username}**, insira uma razão para concluir o banimento.`)
        
    // await this.client.controllers.developer.unblacklist(user.id);
    // return ctx.channel.send(`**${ctx.author.username}**, o usuário \`${user.username}\` voltou a ter todos meus privilégios.`);
    await this.client.controllers.developer.blacklist(user.id, reason);
    
    return ctx.channel.send(`**${ctx.author.username}**, o usuário \`${user.username}\` perdeu todos meus privilégios, agora ele será condenado.`);
  }
}