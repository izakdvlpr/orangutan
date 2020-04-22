import Client from "@client";

import { Application, Request, Response } from "express";

export default class Main {
  public client: Client;
  public app: Application;
  
  constructor(client: Client) {
    this.client = client;    
  }
  
  public register(app: Application): void {
    app.get("/", (req: Request, res: Response) => {
      res.json({ message: "http server is functioning right." })
    });
  }
}