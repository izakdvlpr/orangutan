import { DiscordClient, DiscordEmbed, Command, CommandContext } from "@base";

import { Message } from "discord.js";

export default class MaintenanceSet extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "maintenance";
    this.aliases = ["all", "listar", "todos"];        
    this.category = "config";     
  }     
  
  public async command(ctx: CommandContext): Promise<Message> {    
    const _commands: any = await this.client.database.commands.findAll();
    const list = _commands.filter(m => m.maintenance === true).map(c => `\`${c._id}\` `).join(", ");
      
    if(list)
      return ctx.channel.send(new DiscordEmbed().setTitle(ctx.t("commands:maintenance.list.title")).setDescription([ctx.t("commands:maintenance.list.description"), " ", list].join("\n")))
    else
      return ctx.channel.send(ctx.t("commands:maintenance.list.noList", { user: ctx.author.username }));         
  }
}