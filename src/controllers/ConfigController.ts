import { DiscordClient } from '@app';

export default class ConfigController {
  public client: DiscordClient;

  public name: string;

  constructor(client: DiscordClient) {
    this.client = client;
    this.name = 'config';
  }

  get _guilds() {
    return this.client.database.guilds;
  }

  async setPrefix(_guild: string, text: string) {
    return await this._guilds.update(_guild, {
      $set: { 'config.prefix': text },
    });
  }

  async setLanguage(_guild: string, text: string) {
    return await this._guilds.update(_guild, {
      $set: { 'config.language': text },
    });
  }

  async setWelcome(_guild: string, body: object) {
    return await this._guilds.update(_guild, {
      $set: { 'config.welcome': body },
    });
  }
}
