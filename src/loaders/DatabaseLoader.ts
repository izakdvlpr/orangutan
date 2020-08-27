import { DiscordClient } from '@app';

// import MongoDB from '@database/MongoDB';

export default class DatabaseLoader {
  public client: DiscordClient;

  // public database: MongoDB;

  constructor(client: DiscordClient) {
    this.client = client;
    // this.database = new MongoDB();
  }

  public load() {
    // this.client.database = this.database;
    // return this.inicializeDatabase();
  }

  private inicializeDatabase() {
    // this.client.database = new MongoDB();
    // return this.client.database
    //   .start()
    //   .then(() =>
    //     this.client.logger.log('Database connected', {
    //       tags: ['OrangutanDatabase'],
    //     }),
    //   )
    //   .catch(err =>
    //     this.client.logger.error(err.message, {
    //       tags: ['OrangutanDatabaseError'],
    //     }),
    //   );
  }
}
