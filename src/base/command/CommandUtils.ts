import { DiscordClient } from '@app';

import CommandManager from './CommandManager';

export default class CommandUtils extends CommandManager {
  public client: DiscordClient;

  constructor(client: DiscordClient) {
    super(client);

    this.client = client;
  }
}
