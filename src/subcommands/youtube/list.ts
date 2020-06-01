import { DiscordClient, Command, CommandContext, DiscordEmbed } from "../../";

import { Message } from "discord.js";

export default class YoutubeList extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "youtube";
    this.aliases = ["all", "listar", "todos"];
    this.category = "config";  
    this.description = "Veja a lista dos canais que enviam notificações de vídeos novos.";
  }
  
  public async command(ctx: CommandContext): Promise<Message> {
    let index = 0;    
    
    const { youtubeData }: any = await this.client.database.guilds.get(ctx.guild.id, "youtubeData");      
    const result = youtubeData.map(i => `\`${++index}.\` **${i.author}** - Os vídeos serão enviados no canal de texto: <#${this.client.channels.cache.get(i.channelSend).id}>`).slice(0, 10).join("\n");
    
    if(result.length === 0) return ctx.channel.send(new DiscordEmbed().setDescription(`**${ctx.author.username}**, a lista está vázia.`).setFooter(ctx.author.tag, ctx.author.displayAvatarURL()).setTimestamp())    
    
    return ctx.channel.send(new DiscordEmbed().setTitle("Lista de canais adicionados").setDescription(result).setFooter(`Para deletar um item da lista, use: ${ctx.prefix + this.parent + " " + "remove <número>"}`)        );
  }
}