import { Request, Response, NextFunction } from 'express';
import fetch from 'node-fetch';

import { DiscordClient } from '@app';

const API_URL = 'https://discordapp.com/api';

declare global {
  namespace Express {
    interface Request {
      user?: null;
      guilds?: null;
    }
  }
}

interface authOptions {
  client: DiscordClient;
}

export default class EndpointUtils {
  static authenticate({ client }: authOptions, fetchGuilds = false) {
    return async (req: Request, res: Response, next: NextFunction) => {
      const token = req.get('Authorization');

      if (token) {
        const data = await this._fetchUser(client, token);

        req.user = data;

        if (fetchGuilds) req.guilds = await this._fetchGuilds(client, token);

        return next();
      }

      return res.status(400).json({ ok: false });
    };
  }

  static _fetchUser(client: DiscordClient, token: string) {
    return this._requestDiscord('/users/@me', token).then(async user => {
      const db = await client.database.users.get(String(user.id));
      const _discordApi = async (id: string, _discordAPI?: boolean) => {
        return _discordAPI
          ? client.users.cache.get(id)
          : await client.users.fetch(id);
      };

      user.bot = (await _discordApi(db._id)).bot;
      user.tag = (await _discordApi(db._id)).tag;
      user.avatarURL = user.avatar
        ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}`
        : 'https://discordapp.com/assets/322c936a8c8be1b803cd94861bdfa868.png?size=2048';

      return { ...user, ...db._doc };
    });
  }

  static async _fetchGuilds(client: DiscordClient, token: string) {
    return this._requestDiscord('/users/@me/guilds', token).then(list =>
      list.map(guild => {
        guild.common = client.guilds.cache.has(guild.id);
        guild.iconURL = guild.icon
          ? `https://cdn.discordapp.com/icons/${guild.id}/${guild.icon}`
          : 'https://discordapp.com/assets/322c936a8c8be1b803cd94861bdfa868.png?size=2048';

        return guild;
      }),
    );
  }

  static _requestDiscord(endpoint: string, token: string) {
    if (!token) throw new Error('INVALID_TOKEN');

    return fetch(`${API_URL}${endpoint}`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then(res => (res.ok ? res.json() : Promise.reject(res)));
  }
}
