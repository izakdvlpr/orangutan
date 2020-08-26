import fs from 'fs';
import path from 'path';

import { DiscordClient } from '@app';

export default class ListenerLoader {
  public client: DiscordClient;

  constructor(client: DiscordClient) {
    this.client = client;
  }

  public load() {
    this.inicializeListeners();
  }

  async inicializeListeners(dirPath = 'listeners') {
    const files = fs.readdirSync(path.resolve(__dirname, '..', dirPath));

    this.client.logger.ready(
      `All ${files.length} events were loaded without error.`,
      { tags: ['OrangutanListener'] },
    );

    return files.map(async file => {
      const required = (
        await import(path.resolve(__dirname, '..', dirPath, file))
      ).default;

      const evt = new required(this.client);
      const capitalize = (str: string) =>
        str.charAt(0).toUpperCase() + str.slice(1);

      evt.events.forEach((event: string) => {
        this.client.on(event, (...args) =>
          evt[`on${capitalize(event)}`](...args),
        );
      });

      this.client.events.push(evt);
    });
  }
}
