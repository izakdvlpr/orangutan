import { DiscordClient, DiscordEmbed, Command, CommandContext } from "../../";

import { Message } from "discord.js";

export default class BlacklistList extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "blacklist";
    this.aliases = ["all", "listar", "todos"];
    this.category = "config";     
  }     
  
  public async command(ctx: CommandContext): Promise<Message> {    
    const _users: any = await this.client.database.users.findAll();
    const list = _users.filter(user => user.blacklisted.blacklister === true).map(user => `\`${this.client.users.cache.get(user._id).tag}\``).join(", ");            
      
    if(list)
      return ctx.channel.send(new DiscordEmbed().setTitle(ctx.t("commands:blacklist.list.title")).setDescription([ctx.t("commands:blacklist.list.description"), " ", list].join("\n")))
    else
      return ctx.channel.send(ctx.t("commands:blacklist.list.noList", { user: ctx.author.username }));         
  }
}