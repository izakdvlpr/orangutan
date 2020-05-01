import { DiscordClient } from "@base";

export default class DeveloperController {
  public client: DiscordClient;
  public name: string;
  
  constructor(client: DiscordClient) {
    this.client = client;
    this.name = "developer";
  }    
  
  get _users () {
    return this.client.database.users;
  }
  
  get _commands() {
    return this.client.database.commands;
  }
  
  async maintenance(_command, manu) {
    return await this._commands.update(_command, { maintenance: manu });
  }    
  
  async blacklist(_user, because) {
    return await this._users.update(_user, { blacklisted: { reason: because, blacklister: true } });
  }

  async unblacklist(_user) {        
    return await this._users.update(_user, { blacklisted: { reason: null, blacklister: false } });
  }
  
  async blacklisted(_user) {
    const user: any = await this._users.get(_user, "blacklisted");
    return user ? user.blacklisted : null;
  }
}