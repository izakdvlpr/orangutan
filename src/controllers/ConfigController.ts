import { DiscordClient } from "@base";

export default class ConfigController {
  public client: DiscordClient;
  public name: string
  
  constructor(client: DiscordClient) {
    this.client = client;
    this.name = "config";
  }    
  
  get _guilds () {
    return this.client.database.guilds;
  }
  
  async setPrefix(guild, text) {
    if(!guild) throw new Error('unidentified server');    
    return await this._guilds.update(guild.id, {
      $set: {
        prefix: text
      }
    });
  }
  
  async setLanguage(guild, text) {
    if(!guild) throw new Error('unidentified server');    
    return await this._guilds.update(guild.id, {
      $set: {
        language: text
      }
    });
  }
  
  async setYoutubeNotification(guild, video, youtube, channel) {
    if(!guild) throw new Error('unidentified server');  
    return await this._guilds.update(guild.id, {
      $push: {                            
        youtubeData: {
          title: video.items[0].title,
          link: video.items[0].link,
          linkId: video.items[0].id.split("yt:video:").pop(),
          pubDate: video.items[0].pubDate,
          author: video.items[0].author,
          authorId: youtube.channelId,
          channelSend: channel.id,
        },
        youtubeVideos: video.items[0].link,
      },
      $inc: {
        youtubeLimit: 1,
      }
    });
  }
  
  async removeYoutubeNotification(guild, video) {
    if (!guild) throw new Error('unidentified server');
    return await this._guilds.update(guild.id, {
      $pull: {
        youtubeData: video,          
        youtubeVideos: video.link,
      },
      $inc: {
        youtubeLimit: -1,
      }
    });
  }
}