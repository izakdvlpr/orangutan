import 'dotenv/config';

import { Client, ClientOptions, Collection } from 'discord.js';
import { Application } from 'express';
import fs from 'fs';
import { i18n } from 'i18next';
import path from 'path';

import { Command } from '@command';

// import MongoDB from '@database/MongoDB';

import { LoggerUtils } from '@utils';

import { ILoggerUtils } from '@interfaces';

export default class DiscordClient extends Client {
  public language: i18n;

  // public database: MongoDB;

  public httpServer: Application;

  public httpRoutes: string[];

  public events: string[];

  public commands: Collection<string, Command>;

  public logger: ILoggerUtils;

  constructor(options?: ClientOptions) {
    super(options);

    this.logger = LoggerUtils;

    this.commands = new Collection();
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

      const loader = new required(this);

      await loader.load();
    });
  }
}
