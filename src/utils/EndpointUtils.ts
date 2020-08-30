import { Request, Response, NextFunction } from 'express';
import fetch from 'node-fetch';

import { DiscordClient } from '@app';

const API_URL = 'https://discordapp.com/api';

interface authOptions {
  client: DiscordClient;
}

export default class EndpointUtils {
  static authenticate({ client }: authOptions, fetchGuilds = false) {
    return async (req: Request, res: Response, next: NextFunction) => {
      const token = req.get('Authorization');

      if (token) {
          const data = await this._fetchUser(token);

          req.user = data;

          // if (fetchGuilds) req.guilds = await this._fetchGuilds(client, accessToken);

          return next();
        // try {
        // } catch (err) {
          // return res.status(401).json({ ok: false });
        // }
      }

      return res.status(400).json({ ok: false });
    };
  }

  static _fetchUser(token: string) {
    return this._requestDiscord('/users/@me', token);
  }

  static async _fetchGuilds(client: DiscordClient, token: string) {
    return this._requestDiscord('/users/@me/guilds', token).then(gs =>
      gs.map(g => {
        g.common = client.guilds.cache.has(g.id);

        return g;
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
