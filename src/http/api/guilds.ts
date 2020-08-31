import { Application, Router } from 'express';

import { DiscordClient } from '@app';

import { Route } from '@structures';

export default class Guilds extends Route {
  public client: DiscordClient;

  public name: string;

  constructor(client: DiscordClient) {
    super(
      {
        name: 'guilds',
      },
      client,
    );

    this.client = client;
  }

  register(app: Application) {
    const router = Router();

    router.get('/:guildId/members', async (req, res) => {
      const { guildId } = req.params;
      if (!guildId)
        return res.status(404).json({ message: 'Id was not provided' });

      const guild = this.client.guilds.cache.find(
        guild => guild.id === guildId,
      );
      if (!guild) return res.status(404).json({ message: 'Guild not found!' });

      const db = await this.client.database.guilds.get(String(guildId));
      const {
        id,
        name,
        icon,
        members,
        memberCount,
        channels,
        roles,
        verificationLevel,
        ownerID,
        region,
      } = this.client.guilds.cache.get(db._id);

      return res.status(201).json({
        id,
        name,
        iconURL: icon
          ? `https://cdn.discordapp.com/icons/${id}/${icon}`
          : 'https://discordapp.com/assets/322c936a8c8be1b803cd94861bdfa868.png',
        members: members.cache,
        memberCount,
        channels: channels.cache,
        roles: roles.cache,
        verificationLevel,
        ownerID,
        region,
        ...db._doc,
      });
    });

    app.use(this.path, router);
  }
}
