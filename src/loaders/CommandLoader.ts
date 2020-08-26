import fs from 'fs';
import path from 'path';

import { DiscordClient } from '@app';

export default class CommandLoader {
  public client: DiscordClient;

  constructor(client: DiscordClient) {
    this.client = client;
  }

  public load() {
    this.inicializeCommands();
  }

  private inicializeCommands(dirPath = 'commands') {
    return fs.readdir(
      path.resolve(__dirname, '..', dirPath),
      async (err, folders) => {
        if (err)
          return this.client.logger.error(String(err), {
            tags: ['OrangutanCommand'],
          });
        if (!folders) return;

        await Promise.all(
          folders.map(async folder => {
            fs.readdir(
              path.join(__dirname, '..', dirPath, folder),

              async (err, files) => {
                if (err)
                  return this.client.logger.error(String(err), {
                    tags: ['OrangutanCommand'],
                  });
                if (!files) return;

                this.client.logger.ready(
                  `All ${files.length} commands were loaded without error.`,
                  { tags: ['OrangutanCommand'] },
                );

                await Promise.all(
                  files.map(async file => {
                    const required = (
                      await import(
                        path.join(__dirname, '..', dirPath, folder, file)
                      )
                    ).default;

                    const name = file.replace(/.ts/g, '').toLowerCase();

                    const command = new required(name, this.client);

                    console.log(command.name);

                    this.client.commands.set(name, command);
                  }),
                );
              },
            );
          }),
        );
      },
    );
  }
}
