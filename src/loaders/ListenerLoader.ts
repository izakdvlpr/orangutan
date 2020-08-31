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

  private inicializeListeners(dirPath = 'listeners'): void {
    return fs.readdir(
      path.resolve(__dirname, '..', dirPath),
      async (err, files) => {
        if (err)
          return this.client.logger.error(String(err), {
            tags: ['OrangutanListener'],
          });
        if (!files) return;

        this.client.logger.ready(
          `All ${files.length} events were loaded without error`,
          { tags: ['OrangutanListener'] },
        );

        await Promise.all(
          files.map(async file => {
            const required = (
              await import(path.join(__dirname, '..', dirPath, file))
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
          }),
        );
      },
    );
  }
}
