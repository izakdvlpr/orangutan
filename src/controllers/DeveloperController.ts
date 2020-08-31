import { DiscordClient } from '@app';

export default class ConfigController {
  public client: DiscordClient;

  public name: string;

  constructor(client: DiscordClient) {
    this.client = client;
    this.name = 'developer';
  }
}
