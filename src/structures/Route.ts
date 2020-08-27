import { DiscordClient } from '@app';

interface parentRouteProps {
  path: string;
}

interface RouteOptions {
  name: string;
  parentRoute?: parentRouteProps;
}

export default class Route {
  public client: DiscordClient;

  public name: string;

  public parentRoute?: parentRouteProps;

  constructor(options: RouteOptions, client: DiscordClient) {
    this.client = client;

    this.name = options.name;
    this.parentRoute = options.parentRoute;
  }

  get path() {
    return `${this.parentRoute ? this.parentRoute.path : '/api'}/${this.name}`;
  }
}
