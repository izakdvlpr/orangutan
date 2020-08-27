import { Application, Router } from 'express';

import { DiscordClient } from '@app';

import { Route } from '@structures';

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

    router.get('/login', (req, res) => {});

    router.get('/@me', (req, res) => {});

    app.use(this.path, router);
  }
}
