import Client from "@client";

import express from "express";
import cors from "cors";
import { readdirSync } from "fs";

export default class HTTPServer {
  public client: Client;
  public app: express.Application;
  
  constructor(client: Client) {
    this.client = client;
    this.app = express();
  }
  
  public start(): void {
    this.inicializeHTTPServer();
  }
  
  private inicializeHTTPServer(): void {
    this.app.use(cors());
    this.app.use(express.json());
    this.app.use(express.urlencoded({extended: true })); 
    
    this.addRoutes("api");
    
    this.app.listen(3333, () => {
      console.log("[HTTPServer] Is alive!")
    });
  }
  
  private addRoutes(dir: string) {
    const files = readdirSync(`${__dirname}/${dir}`);
    
    files.forEach(async (file) => {      
      const RouteClass = (await import(`${__dirname}/${dir}/${file}`)).default;
      const router = new RouteClass(this.client);
      
      router.register(this.app);
    });
  }
}