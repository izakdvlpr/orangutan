import { Application, Router } from 'express';
import fetch from 'node-fetch';
import { URLSearchParams } from 'url';

import { DiscordClient } from '@app';

import { Route } from '@structures';
import { EndpointUtils } from '@utils';

const API_URL = 'https://discordapp.com/api';

export default class Web extends Route {
  public client: DiscordClient;

  public name: string;

  constructor(client: DiscordClient) {
    super(
      {
        name: 'web',
      },
      client,
    );

    this.client = client;
  }

  register(app: Application) {
    const router = Router();

    router.get('/login', async (req, res) => {
      const { code } = req.query;

      if (code) {
        try {
          const {
            access_token: accessToken,
            expires_in: expiresIn,
            refresh_token: refreshToken,
            token_type: tokenType,
            scope,
          } = await this._exchangeCode(code);

          res.json({
            accessToken,
            refreshToken,
            expiresIn,
            expiresAt: Date.now() + expiresIn * 1000,
            tokenType,
            scope,
          });
        } catch (e) {
          res
            .status(403)
            .json({ error: "Couldn't validate authentication code!" });
        }
      } else {
        res
          .status(400)
          .json({ error: "An authentication code wasn't provided!" });
      }
    });

    router.get('/@me', EndpointUtils.authenticate(this, true), (req, res) => {
      res.json({ user: req.user, guilds: req.guilds });
    });

    app.use(this.path, router);
  }

  _exchangeCode(code: string | any) {
    return this._tokenRequest({ code, grant_type: 'authorization_code' });
  }

  _tokenRequest(params = {}) {
    const body = new URLSearchParams({
      client_id: process.env.CLIENT_ID,
      client_secret: process.env.CLIENT_SECRET,
      redirect_uri: process.env.REDIRECT_URI,
      scope: 'guilds identify',
      ...params,
    });

    return fetch(`${API_URL}/oauth2/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    }).then(res => (res.ok ? res.json() : Promise.reject(res)));
  }
}
