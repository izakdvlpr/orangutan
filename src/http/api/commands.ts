//@ts-nocheck

import { DiscordClient } from "@base";

import { Application, Request, Response } from "express";

export default class Commands {
  public client: DiscordClient;
  public app: Application;
  
  constructor(client: DiscordClient) {
    this.client = client;    
  }
  
  public register(app: Application): void {
    app.get("/commands", (req: Request, res: Response) => {
      const t = this.client.language.getFixedT(req.query.language || "pt");
      
      const commands = this.client.commands.filter(c => !(c.category === "developer"));
      const categories = commands
        .map(c => c.category)
        .filter((v, i, a) => a.indexOf(v) === i)
        .sort((a, b) => t(`categories:${a}`).localeCompare(t(`categories:${b}`)))
        .map(category => ({
          name: category,
          displayName: t(`categories:${category}`),
          commands: commands.filter(c => c.category === category)
            .sort((a, b) => a.name.localeCompare(b.name))
            .map(c => c.asJSON(t))
        }));
        
      return res.status(200).json({ categories })
    });
  }
}