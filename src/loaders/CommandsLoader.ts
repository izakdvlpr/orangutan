import { DiscordClient } from "@app";

export default class CommandsLoader {
  public client: DiscordClient;

  constructor(client: DiscordClient) {
    this.client = client;
  }

  public load(): void {}
}
