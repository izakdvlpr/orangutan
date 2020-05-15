import { DiscordClient, HTTPServer } from "../";

export default class HTTPServerLoader {  
  public client: DiscordClient;  
    
  constructor(client: DiscordClient) {    
    this.client = client;    
  }
  
  public load() {    
    return this.inicializeHTTPServer();    
  }
  
  private async inicializeHTTPServer(HTTPWrapper = HTTPServer) {
    this.client.httpserver = new HTTPWrapper(this.client);            
    this.client.httpserver.start();            
  }
}