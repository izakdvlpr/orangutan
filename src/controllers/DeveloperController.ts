import { DiscordClient } from '@app';

export default class ConfigController {
  public client: DiscordClient;

  public name: string;

  constructor(client: DiscordClient) {
    this.client = client;
    this.name = 'developer';
  }

  get _clientUtils() {
    return this.client.database.clientUtils;
  }

  get _users() {
    return this.client.database.users;
  }

  get _commands() {
    return this.client.database.commands;
  }

  async addDeveloper(_userId: string) {
    await this._clientUtils.update(this.client.user.id, {
      $push: { developers: _userId },
    });

    await this._users.update(_userId, {
      developer: true,
    });
  }

  async removeDeveloper(_userId: string) {
    await this._clientUtils.update(this.client.user.id, {
      $pull: { developers: _userId },
    });

    await this._users.update(_userId, {
      developer: false,
    });
  }

  async blacklist(_userId: string, because: string) {
    await this._clientUtils.update(this.client.user.id, {
      $push: { bans: _userId },
    });

    await this._users.update(_userId, {
      blacklisted: {
        reason: because,
        blacklister: true,
      },
    });
  }

  async unblacklist(_userId: string) {
    await this._clientUtils.update(this.client.user.id, {
      $pull: { bans: _userId },
    });

    await this._users.update(_userId, {
      blacklisted: {
        reason: null,
        blacklister: false,
      },
    });
  }

  async blacklisted(_userId: string) {
    const user: any = await this._users.get(_userId, 'blacklisted');

    return user ? user.blacklisted : null;
  }

  async maintenance(_commandName: string, type: boolean) {
    return await this._commands.update(_commandName, { maintenance: type });
  }
}
