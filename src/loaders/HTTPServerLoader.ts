import { DiscordClient, HTTPServer } from "../";

export default class HTTPServerLoader {  
  public client: DiscordClient;
  public httpserver: any;
    
  constructor(client: DiscordClient) {    
    this.client = client;
    this.httpserver = false;
  }
  
  public load(): any {
    this.client.httpserver = this.httpserver;  
    
    return this.loaderHTTPServer();    
  }
  
  private loaderHTTPServer(HTTPWrapper = HTTPServer): any {
    this.client.httpserver = new HTTPWrapper(this.client);            
    this.client.httpserver.start();    
  }
}