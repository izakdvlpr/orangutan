import { GuildMember } from 'discord.js';

import { DiscordClient } from '@app';

export default class AutoModerator {
  public client: DiscordClient;

  public events: string[];

  constructor(client: DiscordClient) {
    this.client = client;
    this.events = ['guildMemberAdd', 'guildMemberRemove'];
  }

  public async onGuildMemberAdd(member: GuildMember) {
    const guildDB: any = await this.client.database.guilds.get(
      member.guild.id,
      'config',
    );

    if (guildDB.config.welcome.on) {
      if (member.guild.channels.cache.get(guildDB.config.welcome.id)) {
        const message = guildDB.config.welcome.message.replace(
          '[user]',
          `<@${member.id}>`,
        );

        return member.guild.channels.cache
          .get(guildDB.config.welcome.id)
          .send(message);
      }
    }
  }

  public async onGuildMemberRemove(member: GuildMember) {}
}
