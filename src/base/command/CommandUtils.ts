import { DiscordClient } from "@base";

import CommandManager from "./CommandManager";
import CommandContext from "./CommandContext";

import { GuildChannel } from "discord.js";
import puppeteer from "puppeteer";

export default class CommandUtils extends CommandManager {
  public client: DiscordClient;
  
  constructor(client: DiscordClient) {
    super(client);
    
    this.client = client;
  }    
  
  public getChannel(ctx: CommandContext, args: string[]): false | GuildChannel {
    return ctx.guild.channels.cache.find(c => c.id.includes(args.join(" ").replace(/<|#|>/g, ""))) ||
      ctx.message.guild.channels.cache.find(c => c.name.toLowerCase().includes(args.join(" ").toLowerCase())) ||
      ctx.message.guild.channels.cache.get(args.join(" ")) ||
      false;
  }             
  
  public async getScreenShot(url: string) {
    const browser = puppeteer.launch({ args: ["--no-sandbox"] });    
    const page = await (await browser).newPage();      
    
    try {
      page.on("error", (err) => {
        return console.error(err.message);
      });
      
      await page.setViewport({
        width: 1440,
        height: 900
      });
      await page.goto(url);    
      
      return await page.screenshot({
        type: "png"
      });
    } catch (err) {            
      console.error(err.message);      
      return "INVALID_URL";
    } finally {
      try {
        await page.close();
      } catch (err) {
        console.error(err);        
        process.exit(1);
      }
    }
  }
}