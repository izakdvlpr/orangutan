import "dotenv/config";

import discord from "discord.js";

import fs from "fs";
import path from "path";

export default class DiscordClient extends discord.Client {
  constructor(options?: discord.ClientOptions) {
    super(options);

    this.inicializeLoaders();
  }

  public async start(): Promise<void> {
    await super
      .login(process.env.DISCORD_TOKEN)
      .then(() => console.log("Bot iniciado"));
  }

  private async inicializeLoaders(dirPath: string = "loaders") {
    const files = fs.readdirSync(path.resolve(__dirname, "..", "..", dirPath));
    
    console.log(`Carregados ${files.length}`)

    return files.map(async (file) => {
      const required = (await import(
        path.resolve(__dirname, "..", "..", dirPath, file)
      )).default;
      const loader = new required(this);

      await loader.load();
    });
  }
}
