import chalk from 'chalk';
import cors from 'cors';
import express, { Application } from 'express';
import fs from 'fs';
import morgan from 'morgan';
import path from 'path';

import { DiscordClient } from '@app';

import { Route } from '@structures';

export default class HTTPLoader {
  public client: DiscordClient;

  public app: Application;

  public httpServer: Application;

  public httpRoutes: string[];

  constructor(client: DiscordClient) {
    this.client = client;

    this.httpServer = null;
    this.httpRoutes = [];

    this.app = express().disable('x-powered-by');
  }

  public load() {
    try {
      this.initializeHTTPServer();

      this.client.httpServer = this.app;
      this.client.httpRoutes = this.httpRoutes;

      return true;
    } catch (e) {
      this.client.logger.error(e, { tags: ['OrangutanHTTPServer'] });
    }

    return false;
  }

  private initializeHTTPServer(port = process.env.PORT) {
    if (!port)
      return this.client.logger.error(
        `Server not started - Required environment variable "PORT" is not set.`,
        { tags: ['OrangutanHTTPServer'] },
      );

    this.app.use(cors());

    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: false }));
    this.app.use(express.static(path.resolve(__dirname, '..', 'assets')));

    this.app.use(
      morgan(
        `${chalk.bgYellow('[WARN]')} ${chalk.yellow(
          '[OrangutanHTTPServer]',
        )} ${chalk.yellow(
          ':method :url - IP :remote-addr - Code :status - Size :res[content-length] B - Handled in :response-time ms',
        )}`,
      ),
    );

    this.app.listen(port, () => {
      this.client.logger.ready(`Listening on port ${port}`, {
        tags: ['OrangutanHTTPServer'],
      });
    });

    return this.initializeRoutes();
  }

  private initializeRoutes(dirPath = 'http/api') {
    const files = fs.readdirSync(path.join(__dirname, '..', dirPath));

    return files.map(async file => {
      const required = (await import(path.join(__dirname, '..', dirPath, file)))
        .default;
      const router = new required(this.client);

      this.addRoute(router);
    });
  }

  private addRoute(router) {
    if (!(router instanceof Route)) {
      this.client.logger.error(`${router.name} failed to load - Not a Route`, {
        tags: ['HTTP'],
      });
    }

    router.register(this.app);

    this.httpRoutes.push(router);
  }
}
