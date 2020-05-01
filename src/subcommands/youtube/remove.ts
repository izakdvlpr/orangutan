import { DiscordClient, DiscordEmbed, Command, CommandContext, Colors } from "../../";

export default class YoutubeRemove extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "youtube";
    this.aliases = ["del", "remover", "deletar"];
    this.category = "config";  
    this.description = "Remova um canal da lista.";    
  }
  
  public async command(ctx: CommandContext, args: string[]) {
    const query = args[0];
    const { youtubeData }: any = await this.client.database.guilds.get(ctx.guild.id, "youtubeData");    

    if(!query) return ctx.channel.send(
      new DiscordEmbed(ctx.author)
        .setDescription(`**${ctx.author.username}**, informe o número do canal que está na lista de canais. Para ver a lista digite: \`${ctx.prefix + this.parent + " " + "list"}\` para obter o número.`)
        .setFooter(ctx.author.tag, ctx.author.displayAvatarURL())
        .setTimestamp()
    );                
    
    const num = parseInt(query) - 1;
    const videos = youtubeData.map(v => v);
    const video = videos[num];        
    
    if(videos.length === 0) {
      return ctx.channel.send(
        new DiscordEmbed()
          .setDescription(`**${ctx.author.username}**, a lista está vázia.`)
          .setColor(Colors.hex.warning)
          .setFooter(ctx.author.tag, ctx.author.displayAvatarURL())
          .setTimestamp()
      );
    }
    
    if(["all", "todos", "clear", "limpar"].includes(query)) {
      return ctx.channel.send("todos");
    }
    
    if(video) {            
      await this.client.controllers.config.removeYoutubeNotification(ctx.guild.id, video);
      
      return ctx.channel.send(
        new DiscordEmbed()
          .setDescription(`**${ctx.author.username}**, o canal \`${video.author}\` foi deletado da liststagem.`)
          .setColor(Colors.hex.success)
          .setFooter(ctx.author.tag, ctx.author.displayAvatarURL())
          .setTimestamp()
      );
    } else {
      return ctx.channel.send(
        new DiscordEmbed()
          .setDescription(`**${ctx.author.username}**, este número não foi encontrado ou não está na lista de canais. Para ver a lista digite: \`${ctx.prefix + this.parent + " " + "list"}\` para obter o número.`)
          .setColor(Colors.hex.error)
          .setFooter(ctx.author.tag, ctx.author.displayAvatarURL())
          .setTimestamp()
      );
    }        
  }
}