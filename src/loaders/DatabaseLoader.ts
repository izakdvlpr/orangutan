import { DiscordClient, MongoDB } from "../";

export default class DatabaseLoader {  
  public client: DiscordClient;
  public database: any;
  
  constructor(client: DiscordClient) {    
    this.client = client;
    this.database = false;
  }
  
  public load(): Promise<void> {
    this.client.database = this.database;
    
    return this.inicializeDatabase();    
  }
  
  private inicializeDatabase(DBWrapper = MongoDB, options = {}): Promise<void> {
    this.client.database = new DBWrapper(options);
    
    return this.client.database.start()
      .then(() => this.client.log(`Database connected.`, { tags: ["MongoDB"] }))
      .catch(err => this.client.logError("MongoDB", err.message));
  }
}