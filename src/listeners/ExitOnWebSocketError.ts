import { ErrorEvent } from 'discord.js';

import { DiscordClient } from '@app';

export default class ExitOnWebSocketError {
  public client: DiscordClient;

  public events: string[];

  constructor(client: DiscordClient) {
    this.client = client;
    this.events = ['error'];
  }

  public async onError(err: ErrorEvent) {
    this.client.logger.error(String(err.error), {
      tags: ['DiscordExitOnWebSocketError'],
    });

    process.exit(1);
  }
}
