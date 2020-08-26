import { Guild } from 'discord.js';

import { DiscordClient, DiscordEmbed } from '@app';

export default class GuildLogging {
  public client: DiscordClient;

  public events: string[];

  constructor(client: DiscordClient) {
    this.client = client;
    this.events = ['guildCreate', 'guildDelete'];
  }

  public async onGuildCreate(guild: Guild) {
    const guildVerify = await this.client.database.guilds.verify(guild.id);
    if (!guildVerify)
      await this.client.database.guilds.model.create({
        _id: guild.id,
        prefix: process.env.PREFIX,
      });

    const guildDB: any = await this.client.database.guilds.model.findById(
      guild.id,
    );

    const embedChannel = guild.channels.cache
      .filter(c => c.type === 'text')
      .array()[0];
    if (embedChannel)
      embedChannel.send(
        new DiscordEmbed()
          .setAuthor(
            'Ei! Obrigado por me adicionar!',
            this.client.user.displayAvatarURL(),
          )
          .setDescription(
            `Para poder ver meus comandos digite: \`${guildDB.prefix}help\`. Se você tiver alguma dúvida sobre meus comandos, basta entrar no meu servidor de [suporte](${process.env.SUPPORT_LINK}) e enviar no chat de dúvidas sua dúvida.`,
          ),
      );

    this.client.logger.log(
      `I was added to the ${guild.name} server that belongs to ${guild.owner.user.tag} and has ${guild.memberCount} members.`,
      {
        tags: ['OrangutanGuildJoin'],
      },
    );
  }

  public async onGuildDelete(guild: Guild) {
    const guildVerify = await this.client.database.guilds.verify(guild.id);
    if (guildVerify)
      await this.client.database.guilds.model.findOneAndDelete({
        _id: guild.id,
      });

    this.client.logger.warn(
      `I was removed from the server ${guild.name} that belonged to ${guild.owner.user.tag} and had ${guild.memberCount} members`,
      {
        tags: ['OrangutanGuildRemove'],
      },
    );
  }
}
