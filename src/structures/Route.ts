import { Application } from 'express';

import { DiscordClient } from '@app';

interface ParentRouteProps {
  path: string;
}

interface RouteOptions {
  name: string;
  parentRoute?: ParentRouteProps;
}

export default class Route {
  public client: DiscordClient;

  public name: string;

  public parentRoute: ParentRouteProps;

  constructor(options: RouteOptions, client: DiscordClient) {
    this.client = client;

    this.name = options.name;
    this.parentRoute = {
      path: options.parentRoute.path,
    };
  }

  get path() {
    return `${this.parentRoute ? '' : '/api'}${
      this.parentRoute ? this.parentRoute.path : ''
    }/${this.name}`;
  }

  _register(app: Application) {
    this.register(app);
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  register(app: Application) {}
}
