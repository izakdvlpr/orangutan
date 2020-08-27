import { ErrorEvent } from 'discord.js';

import { DiscordClient } from '@app';

export default class ExitOnWebSocketError {
  public client: DiscordClient;

  public events: string[];

  constructor(client: DiscordClient) {
    this.client = client;
    this.events = ['error'];
  }

  public async onError(err: ErrorEvent): Promise<void> {
    this.client.logger.error(String(err), {
      tags: ['DiscordExitOnWebSocketError'],
    });

    process.exit(1);
  }
}
