import fs from 'fs';
import path from 'path';

import { DiscordClient } from '@app';

export default class ControllerLoader {
  public client: DiscordClient;

  public controllers: object;

  constructor(client: DiscordClient) {
    this.client = client;
    this.controllers = {};
  }

  public load(): void {
    this.client.controllers = this.controllers;

    return this.inicializeControllers();
  }

  private inicializeControllers(dirPath = 'controllers'): void {
    return fs.readdir(
      path.resolve(__dirname, '..', dirPath),
      async (err, files) => {
        if (err)
          return this.client.logger.error(String(err), {
            tags: ['OrangutanController'],
          });
        if (!files) return;

        this.client.logger.ready(
          `All ${files.length} controllers were loaded without error`,
          { tags: ['OrangutanController'] },
        );

        await Promise.all(
          files.map(async file => {
            const required = (
              await import(path.join(__dirname, '..', dirPath, file))
            ).default;

            const controller = new required(this.client);

            this.controllers[controller.name] = controller;
          }),
        );
      },
    );
  }
}
