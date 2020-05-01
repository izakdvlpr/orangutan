import { DiscordClient, Command, CommandContext, Colors } from "../../";
import { DiscordEmbed } from "@base";

export default class MaintenceSet extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "maintence";
    this.aliases = ["list"];        
    this.category = "config"; 
    this.description = "Lista todos os comandos que estão em manutenção."       
  }     
  
  public async command(ctx: CommandContext, args: string[]) {    
    const commands: any = await this.client.database.commands.findAll();
    const list = commands
      .filter(m => m.maintenance === true)
      .map(c => `\`${c._id}\` `)
      .join(', ');
      
    if(list) {
      return ctx.channel.send(
        new DiscordEmbed()
          .setTitle("Comandos em Manutenção:")
          .setDescription([
            `Está é a lista dos comandos que serão executados e exterminados para sempre do meu sistema. Com a ordem de meu querido criador estarei tomando essa decisão removendo esse dados.`,
            " ",
            list
          ].join("\n"))
      )
    } else {
      return ctx.channel.send(`**${ctx.author.username}**, nenhum comando está em manutenção no momento.`);
    }        
  }
}