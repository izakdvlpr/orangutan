import { Application, Router } from 'express';

import { DiscordClient } from '@app';

import Route from '@structures/Route';

export default class Web extends Route {
  public client: DiscordClient;

  public name: string;

  constructor(name: string, client: DiscordClient) {
    super(
      {
        name: 'session',
        parentRoute: {
          path: '/api',
        },
      },
      client,
    );
  }

  register(app: Application) {
    const router = Router();

    router.get('/', (req, res) => {
      res.json({ ok: true });
    });

    app.use(this.path, router);
  }
}
