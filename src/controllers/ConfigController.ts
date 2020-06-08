import { DiscordClient } from "@base";
import Repo from "database/Repo";

export default class ConfigController {
  public client: DiscordClient;
  public name: string;
  
  constructor(client: DiscordClient) {
    this.client = client;
    this.name = "config";
  }    
  
  get _guilds (): Repo {
    return this.client.database.guilds;
  }
  
  async prefix(_guild, text): Promise<any> {
    return await this._guilds.update(_guild, { $set: { "config.prefix": text } });
  }
  
  async language(_guild, text): Promise<any> {
    return await this._guilds.update(_guild, { $set: { "config.language": text } });
  }
  
  async welcome(_guild, body): Promise<any> {
    return await this._guilds.update(_guild, { $set: { "config.welcome": body } });
  }
  
  async setYoutubeNotification(_guild, video, youtube, _channel): Promise<any> {
    return await this._guilds.update(_guild, {
      $push: {
        "config.youtube.data": {
          title: video.items[0].title,
          link: video.items[0].link,
          linkId: video.items[0].id.split("yt:video:").pop(),
          pubDate: video.items[0].pubDate,
          author: video.items[0].author,
          authorId: youtube.channelId,
          channelSend: _channel
        },
        "config.youtube.videos": video.items[0].link
      },
      $inc: {
        "config.youtube.limit": 1
      }
    });
  }
  
  async removeYoutubeNotification(_guild, video): Promise<any> {    
    return await this._guilds.update(_guild, {
      $pull: {
        "config.youtube.data": video,
        "config.youtube.videos": video.link
      },
      $inc: {
        "config.youtube.limit": -1
      }
    });
  }
}