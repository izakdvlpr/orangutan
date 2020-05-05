import { DiscordClient, Command, CommandContext } from "../../";
import { DiscordEmbed } from "@base";

export default class MaintenanceSet extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "maintenance";
    this.aliases = ["all", "listar", "todos"];        
    this.category = "config"; 
    this.description = "Lista todos os comandos que estão em manutenção."       
  }     
  
  public async command(ctx: CommandContext, args: string[]) {    
    const _commands: any = await this.client.database.commands.findAll();
    const list = _commands.filter(m => m.maintenance === true).map(c => `\`${c._id}\` `).join(', ');
      
    if(list)
      return ctx.channel.send(new DiscordEmbed().setTitle(ctx.t("commands:maintenance.list.title")).setDescription([ctx.t("commands:maintenance.list.description"), " ", list].join("\n")))
    else
      return ctx.channel.send(ctx.t("commands:maintenance.list.noList", { author: ctx.author.username }));         
  }
}