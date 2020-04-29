import { DiscordClient, DiscordEmbed, Command, CommandContext, Colors } from "../../";

import YouTube from "simple-youtube-api";
import { Message } from "discord.js";
import RssParser from "rss-parser";

const request = new RssParser();
const youtubeLogo = "https://cdn.discordapp.com/attachments/692797365358166088/703311282379423774/youtube.png";
const msgTimeOut = async (ctx, msg, time, type) => {
  await new Promise(function (resolve, reject) {
    setTimeout(resolve, time)
  });  
  await msg.delete();  
  return ctx.channel.send(
    new DiscordEmbed()
      .setDescription(`**${ctx.author.username}**, ${type}.`)
      .setColor(Colors.hex.warning)
      .setFooter(ctx.author.tag, ctx.author.displayAvatarURL())
      .setTimestamp()
  ).then((last) => last.delete({ timeout: 3000 }));
};

export default class YoutubeSet extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "youtube";
    this.aliases = ["setar"];
    this.category = "config";    
    this.usage = "<link>";
    this.description = "Adicione o canal e onde serão enviadas as notificações.";        
  }     
  
  public async command(ctx: CommandContext, args: string[]): Promise<Message> {    
    //=>ADICIONAR PERMISSÕES   
    //=>ERRO DO CANAL ELE N PEGA O MENCIONADO    
    
    const query: string = args.join(" ");
    let index = 0;           
    
    const youtube = new YouTube(process.env.YOUTUBE_API_KEY);                 
    const result = await youtube.searchChannels(query, 10).then(r => r);        
    
    if(!query) return ctx.channel.send(
      new DiscordEmbed()
        .setDescription(`**${ctx.author.username}**, você precisa insirir o link do canal do youtube.`)
        .setFooter(ctx.author.tag, ctx.author.displayAvatarURL())
        .setTimestamp()
      );                
    
    const guildDB: any = await this.client.database.guilds.get(ctx.guild.id, 'premium youtubeLimit youtubeVideos');
    const rate = guildDB.premium ? 8 : 4;
                
    if(guildDB.youtubeLimit === rate) {
      return ctx.channel.send(
        new DiscordEmbed()
          .setDescription(`**${ctx.author.username}**, desculpe mais você atigiu o limite de \`4\` canais adicionados, remove algum para liberar espaço ou acesse o [servidor de suporte](${process.env.SUPPORT_LINK}) para obter mais informações sobre servidor premium.`)
          .setColor(Colors.hex.error)
          .setFooter(ctx.author.tag, ctx.author.displayAvatarURL())
          .setTimestamp()
        );
    }        
    
    ctx.channel.send(
      new DiscordEmbed()
        .setAuthor(`Resultados para "${query}"`, youtubeLogo)
        .setTitle("Envie o número do resultado com o qual você quer proceder! (10 segundos)")      
        .setColor(Colors.hex.youtube)
        .setDescription(result.map(r => `\`${++index}.\` ${r.raw.snippet.title}`).join("\n"))
        .setFooter("Para cancelar digite: \"cancelar\"")        
    ).then(async (msg) => {            
      const collectorNumber = ctx.channel.createMessageCollector(u => u.author.id == ctx.author.id, { 
        max: 1,
        time: 30000
      });
      
      msgTimeOut(ctx, msg, 30000, 'desculpe mais você demorou muito para digitar o número do resultado');            
      
      return collectorNumber.on('collect', async (r) => {                
        if(r.content === 'cancelar') {
          collectorNumber.stop();
          await msg.delete();
          
          return ctx.channel.send(
            new DiscordEmbed()
              .setDescription(`Cancelando...`)
              .setColor(Colors.hex.warning)
              .setFooter(ctx.author.tag, ctx.author.displayAvatarURL())
              .setTimestamp()
          ).then((last) => last.delete({ timeout: 3000 }));
        } else {
          await msg.delete();
        
          const num = parseInt(r.content) - 1;
          const snippets = result.map(r => r.raw.snippet);
          const channelYoutube = snippets[num];               
          
          if(num > 10) {
            collectorNumber.stop();
            
            return ctx.channel.send(
              new DiscordEmbed()
                .setDescription(`**${ctx.author.username}**, desculpe mais este número é muito grande tente um número de \`1\` a \`10\`.`)
                .setColor(Colors.hex.error)
                .setFooter(ctx.author.tag, ctx.author.displayAvatarURL())
                .setTimestamp()
            );
          } else {      
            if(guildDB.youtubeVideos.find(v => v.author === channelYoutube.title)) {          
              return ctx.channel.send(new DiscordEmbed(ctx.author).setDescription(`**${ctx.author.username}**, este canal do YouTube já foi enviado antes, tente outro nome.`));
            } else {
              return ctx.channel.send(
                new DiscordEmbed(ctx.author)                  
                  .setDescription(`**${ctx.author.username}**, envie no chat o id do canal de texto onde serão enviados as notificações.`)
                  .setColor(Colors.hex.warning)
                  .setFooter("Para cancelar digite: \"cancelar\"")                  
              ).then(async (msg) => {
                const collectorChannelText = ctx.channel.createMessageCollector(u => u.author.id == ctx.author.id, {
                  max: 1,
                  time: 30000
                });
                
                msgTimeOut(ctx, msg, 30000, 'desculpe mais você demorou muito para digitar o ID do canal');                                                            
                
                return collectorChannelText.on('collect', async (r) => {                                                                                                   
                  if(r.content === 'cancelar') {
                    collectorChannelText.stop();
                    await msg.delete();
                    
                    return ctx.channel.send(
                      new DiscordEmbed()
                        .setDescription(`Cancelando...`)
                        .setColor(Colors.hex.warning)
                        .setFooter(ctx.author.tag, ctx.author.displayAvatarURL())
                        .setTimestamp()
                    ).then((last) => last.delete({ timeout: 3000 }));
                  } else {
                    await msg.delete();
                  
                    const channelText: any = ctx.message.guild.channels.cache.find((c) => c.name.toLowerCase().includes(r.content.toLowerCase())) || ctx.message.guild.channels.cache.get(r.content) || false;                
                    
                    if(channelText) {                                
                      request.parseURL(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelYoutube.channelId}`).then(async (video) => {                                               
                        await this.client.database.guilds.update(ctx.guild.id, {
                          $push: {
                            youtubeVideos: {
                              title: video.items[0].title,
                              link: video.items[0].link,
                              pubDate: video.items[0].pubDate,
                              author: video.items[0].author,
                              videoId: video.items[0].id.split('yt:video:').pop(),
                              channelSend: channelText.id,
                            }
                          },
                          $inc: {
                            youtubeLimit: 1,
                          }
                        });
                        
                        return ctx.channel.send(
                          new DiscordEmbed()
                            .setAuthor('Tudo certo!')
                            .setDescription(`Agora toda vez que sair um vídeo novo do canal **${channelYoutube.title}** eu irei enviar as notificações dos vídeos novos no o canal de texto: **<#${channelText.id}>**`)
                            .setColor(Colors.hex.success)
                            .setFooter(ctx.author.tag, ctx.author.displayAvatarURL())
                            .setTimestamp()
                          );             
                      });
                    } else {  
                      collectorChannelText.stop();
                      
                      return ctx.channel.send(
                        new DiscordEmbed()
                          .setDescription(`**${ctx.author.username}**, não econtrei esse canal. Certifique, se o ID foi enviado corretamente.`)
                          .setColor(Colors.hex.error)
                          .setFooter(ctx.author.tag, ctx.author.displayAvatarURL())
                          .setTimestamp()
                        );            
                    }   
                  }                                                            
                });
              });
            }                  
          }   
        }                                     
      });
    });
  }
}