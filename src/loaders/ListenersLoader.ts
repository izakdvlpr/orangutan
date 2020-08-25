import { DiscordClient } from "@app";

export default class ListenersLoader {
  public client: DiscordClient;

  constructor(client: DiscordClient) {
    this.client = client;
  }

  public load(): void {}
}
