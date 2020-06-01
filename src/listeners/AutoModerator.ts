//@ts-nocheck

import { DiscordClient, DiscordEmbed } from "@base";

import { GuildMember } from "discord.js";

export default class AutoModerator {
  public client: DiscordClient;
  public events: string[];

  constructor(client: DiscordClient) {        
    this.client = client;
    this.events = ["guildMemberAdd", "guildMemberRemove"];
  }        
  
  public async onGuildMemberAdd(member: GuildMember): Promise<any> {
    const { config: { welcome } }: any = await this.client.database.guilds.get(member.guild.id, "config");
    
    if(welcome.on) {
      if(member.guild.channels.cache.get(welcome.channel.id)) {        
        const message = welcome.message.replace(/{guildName}/g, `${member.guild.name}`).replace(/{userName}/g, `${member.user.username}`).replace(/{userTag}/g, `${member.user.tag}`).replace(/{userMention}/g, `<@${member.id}>`).replace(/{usersSize}/g, `${member.guild.members.cache.size}`);                
        return welcome.private.on ? member.user.send(message) : member.guild.channels.cache.get(welcome.channel.id).send(message);
      } else {}
    } else {}
  }
  
  public async onGuildMemberRemove(member): Promise<any> {  
       
  }
}