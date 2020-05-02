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
  
  public async command(ctx: CommandContext, args: string[]) {    
    const _users: any = await this.client.database.users.findAll();
    const list = _users
      .filter(user => user.blacklisted.blacklister === true)
      .map(user => `\`${this.client.users.cache.get(user._id).tag}\`|\`${this.client.users.cache.get(user._id).id}\`|\`Motivo: ${user.blacklisted.reason}\``)
      .join(', ');            
      
    if(list) {
      return ctx.channel.send(
        new DiscordEmbed()
          .setTitle("Lista Negra:")
          .setDescription([
            `Está é a lista que será enviada para papai noel, os individos que estão nela não receberão presentes este ano.`,
            " ",
            list
          ].join("\n"))
      )
    } else {
      return ctx.channel.send(`**${ctx.author.username}**, nenhum usuário foi condenado a lista negra ainda.`);
    }        
  }
}