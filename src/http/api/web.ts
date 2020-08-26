import express from 'express';

import { DiscordClient } from '@app';

export default class Web {
  public client: DiscordClient;

  public category: string;

  constructor(client: DiscordClient) {
    this.client = client;

    this.category = '/web';
  }

  register(app: express.Application) {
    const router = express.Router();

    router.get('/', (req, res) => {
      res.json({ ok: true });
    });

    app.use(this.category, router);
  }
}
