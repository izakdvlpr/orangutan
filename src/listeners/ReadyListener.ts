import Client from "@client";

export default class MainListener {
  public client: Client;
  public names: string[];

  constructor(client: Client) {
    this.names = ['ready'];
    this.client = client;
  }
  
  public event(): void {
    this.client.user!.setPresence({ activity: { name: 'Bot online :)' } });
    
    console.log('[Client] Bot online :)');
  }
}