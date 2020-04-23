import { DiscordClient, MongoDB } from "../";

export default class DatabaseLoader {  
  public client: DiscordClient;
  public database: any;
  
  constructor(client: DiscordClient) {    
    this.client = client;
    this.database = false;
  }
  
  public load(): any {
    this.client.database = this.database;
    
    return this.loaderDatabase();    
  }
  
  private loaderDatabase(DBWrapper = MongoDB, options = {}): any {
    this.client.database = new DBWrapper(options);
    
    return this.client.database.start()
      .then(() => console.log('[DatabaseConnect] Database connected.'))
      .catch(err => console.error(err));
  }
}