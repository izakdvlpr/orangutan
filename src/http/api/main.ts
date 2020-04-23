import { DiscordClient } from "@base";

import { Application, Request, Response, NextFunction } from "express";

export default class Main {
  public client: DiscordClient;
  public app: Application;
  
  constructor(client: DiscordClient) {
    this.client = client;    
  }
  
  public register(app: Application): void {
    app.get("/", (req: Request, res: Response , next: NextFunction) => {
      res.json({ message: "http server is functioning right." })
    });
  }
}