import { DiscordClient, HTTPServer } from "../";

export default class HTTPServerLoader {  
  public client: DiscordClient;  
    
  constructor(client: DiscordClient) {    
    this.client = client;    
  }
  
  public load() {    
    return this.inicializeHTTPServer();    
  }
  
  private inicializeHTTPServer(HTTPWrapper = HTTPServer): any {
    this.client.httpserver = new HTTPWrapper(this.client);            
    this.client.httpserver.start();    
  }
}