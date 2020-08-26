import 'dotenv/config';

import discord from 'discord.js';
import fs from 'fs';
import { i18n } from 'i18next';
import path from 'path';

import { Command } from '@command';

import MongoDB from '@database/MongoDB';

import Logger, { LoggerProps } from '@utils/logger';

export default class DiscordClient extends discord.Client {
  public language: i18n;

  public database: MongoDB;

  public logger: LoggerProps;

  public events: string[];

  public commands: discord.Collection<string, Command>;

  constructor(options?: discord.ClientOptions) {
    super(options);

    this.logger = Logger;

    this.commands = new discord.Collection();
    this.events = [];

    this.inicializeLoaders();
  }

  public async start(): Promise<void> {
    await super.login(process.env.DISCORD_TOKEN).then(() =>
      this.logger.log("I'm currently connected to Discord API services", {
        tags: ['OrangutanClient'],
      }),
    );
  }

  private async inicializeLoaders(
    dirPath = 'loaders',
  ): Promise<Promise<void>[]> {
    const files = fs.readdirSync(path.join(__dirname, '..', '..', dirPath));

    this.logger.ready(`Loading a total of ${files.length} files`, {
      tags: ['OrangutanLoaders'],
    });

    return files.map(async file => {
      const required = (
        await import(path.join(__dirname, '..', '..', dirPath, file))
      ).default;
      // eslint-disable-next-line new-cap
      const loader = new required(this);

      await loader.load();
    });
  }
}
