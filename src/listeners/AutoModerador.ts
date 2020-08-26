import { GuildMember } from 'discord.js';

import { DiscordClient } from '@app';

export default class AutoModerator {
  public client: DiscordClient;

  public events: string[];

  constructor(client: DiscordClient) {
    this.client = client;
    this.events = ['guildMemberAdd', 'guildMemberRemove'];
  }

  public async onGuildMemberAdd(member: GuildMember) {}

  public async onGuildMemberRemove(member: GuildMember) {}
}
