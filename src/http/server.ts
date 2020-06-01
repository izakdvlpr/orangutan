import { DiscordClient } from "@base";

import express, { Application } from "express";
import { readdirSync } from "fs";
import { join } from "path";
import cors from "cors";

export default class HTTPServer {
  public client: DiscordClient;
  public app: Application;
  
  constructor(client: DiscordClient) {
    this.client = client;
    this.app = express();    
  }
  
  public start(): void {
    this.inicializeHTTPServer();
  }
  
  private inicializeHTTPServer(): void {
    this.middlewares();
    this.routes("api");        
    
    this.app.listen(3333, () => {
      this.client.log(`Server listening on port 3333`, { tags: ['HTTPServer'] });      
    });
  }
  
  private middlewares(): void {  
    this.app.use(cors());
    
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true })); 
  }
  
  private whitelistRequests(): void {
    const whitelist = process.env.WHITELIST_REQUESTS.split(", ");
    const corsOptions = {
      origin: function (origin, callback) {
        if(whitelist.indexOf(origin) !== -1) {
          callback(null, true)
        } else {
          callback(new Error("Not allowed by CORS"))
        }
      }
    };
    
    this.app.use(cors(corsOptions));
  }
  
  private routes(dir: string): void {
    const files = readdirSync(join(__dirname, dir));
    
    files.forEach(async (file) => {      
      const RouteClass = (await import(join(__dirname, dir, file))).default;
      const router = new RouteClass(this.client);
      
      router.register(this.app);
    });
  }
}