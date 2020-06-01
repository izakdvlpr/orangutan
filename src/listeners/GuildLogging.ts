import { DiscordClient, DiscordEmbed, Constants } from "../";

import { Guild } from "discord.js";

export default class GuildLogging {
  public client: DiscordClient;
  public events: string[];

  constructor(client: DiscordClient) {        
    this.client = client;
    this.events = ["guildCreate", "guildDelete"];
  }        
  
  public async onGuildCreate(guild): Promise<void> {                
    const guildVerify = await this.client.database.guilds.verify(guild.id);
    if(!guildVerify) await this.client.database.guilds.add({ _id: guild.id, prefix: process.env.DEFAULT_PREFIX });        

    const guildDB: any = await this.client.database.guilds.get(guild.id, "config");
    
    const embedChannel = guild.channels.cache.filter(c => c.type === "text").array()[0];
    if(embedChannel) embedChannel.send(new DiscordEmbed().setAuthor(this.client.language.t("events:guildCreate.ctx"), this.client.user.displayAvatarURL()).setDescription(this.client.language.t("events:guildCreate.description", { prefix: guildDB.config.prefix, link: process.env.SUPPORT_LINK })));
  }
  
  public async onGuildDelete(guild: Guild): Promise<void> {                
    const guildVerify = await this.client.database.guilds.verify(guild.id);
    if(guildVerify) await this.client.database.guilds.remove(guild.id);
  }
}