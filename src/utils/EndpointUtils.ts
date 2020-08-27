import { Request, Response, NextFunction } from 'express';
import fetch from 'node-fetch';

const DISCORD_BASE_URL = 'https://discordapp.com/api';

export default class EndpointUtils {
  static authenticate() {
    return async (req: Request, res: Response, next: NextFunction) => {
      const token = req.get('Authorization');

      if (token) {
        try {
          const data = await this._fetchUser(token);

          req.user = data;

          return next();
        } catch (err) {
          return res.status(401).json({ ok: false });
        }
      }

      return res.status(400).json({ ok: false });
    };
  }

  static _fetchUser(token: string) {
    return this._requestDiscord('/users/@me', token);
  }

  static _requestDiscord(endpoint: string, token: string) {
    if (!token) throw new Error('INVALID_TOKEN');

    return fetch(`${DISCORD_BASE_URL}${endpoint}`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then(res => (res.ok ? res.json() : Promise.reject(res)));
  }
}
