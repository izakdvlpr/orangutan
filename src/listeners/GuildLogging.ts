import { DiscordClient } from "@base";

import { Guild } from "discord.js";

export default class GuildLogging {
  public client: DiscordClient;
  public events: string[];

  constructor(client: DiscordClient) {        
    this.client = client;
    this.events = ["guildCreate", "guildDelete"];
  }        
  
  public async onGuildCreate(guild: Guild) {                
    const guildDB = await this.client.database.guilds.verify(guild.id);
    if(!guildDB) await this.client.database.guilds.add({ _id: guild.id, prefix: process.env.DEFAULT_PREFIX });
  }
  
  public async onGuildDelete(guild: Guild) {                
    const guildDB = await this.client.database.guilds.verify(guild.id);
    if(guildDB) await this.client.database.guilds.remove(guild.id);
  }
}