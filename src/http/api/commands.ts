import { Application, Router } from 'express';

import { DiscordClient } from '@app';

import { Route } from '@structures';

export default class Commands extends Route {
  public client: DiscordClient;

  public name: string;

  constructor(client: DiscordClient) {
    super(
      {
        name: 'commands',
      },
      client,
    );

    this.client = client;
  }

  register(app: Application) {
    const router = Router();

    router.get('/', (req, res) => {
      const t = this.client.language.getFixedT(
        String(req.query.language) || 'pt',
      );

      const commands = this.client.commands.filter(
        c => !(c.category === 'developer'),
      );

      const categories = commands
        .map(c => c.category)
        .filter((v, i, a) => a.indexOf(v) === i)
        .sort((a, b) =>
          t(`categories:${a}`).localeCompare(t(`categories:${b}`)),
        )
        .map(category => ({
          name: category,
          displayName: t(`categories:${category}`),
          commands: commands
            .filter(c => c.category === category)
            .sort((a, b) => a.name.localeCompare(b.name))
            .map(c => c.asJSON(t)),
        }));

      return res.status(200).json({ categories });
    });

    router.get('/:name', (req, res) => {
      const t = this.client.language.getFixedT(
        String(req.query.language) || 'pt',
      );

      const commands = this.client.commands.filter(
        c => !(c.category === 'developer'),
      );

      const command = commands.find(c => c.name === req.params.name);
      if (!command) return res.status(400).json({ error: 'Invalid command!' });

      return res.status(200).json({ command: command.asJSON(t) });
    });

    app.use(this.path, router);
  }
}
