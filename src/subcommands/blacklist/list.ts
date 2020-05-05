import { DiscordClient, Command, CommandContext } from "../../";
import { DiscordEmbed } from "@base";

export default class BlacklistList extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "blacklist";
    this.aliases = ["all", "listar", "todos"];
    this.category = "config"; 
    this.description = "Lista negra de todos os usuários maus."       
  }     
  
  public async command(ctx: CommandContext) {    
    const _users: any = await this.client.database.users.findAll();
    const list = _users.filter(user => user.blacklisted.blacklister === true).map(user => `\`${this.client.users.cache.get(user._id).tag}\`|\`${this.client.users.cache.get(user._id).id}\`|\`Motivo: ${user.blacklisted.reason}\``).join(', ');            
      
    if(list)
      return ctx.channel.send(new DiscordEmbed().setTitle(ctx.t("commands:blacklist.list.title")).setDescription([ctx.t("commands:blacklist.list.description"), " ", list].join("\n")))
    else
      return ctx.channel.send(ctx.t("commands:blacklist.list.noList", { author: ctx.author.username }));         
  }
}