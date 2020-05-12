import { DiscordClient } from "@base";

import CommandManager from "./CommandManager";
import CommandContext from "./CommandContext";

import puppeteer from "puppeteer";

export default class CommandUtils extends CommandManager {
  public client: DiscordClient;
  
  constructor(client: DiscordClient) {
    super(client);
    
    this.client = client;
  }
      
  public async getUser(ctx, args, userGuild = false) {
    args = (args && Array.isArray(args) ? args.join(" ") : args ? args : false);
    
    let user: any = false

    try {
      if(args) {
        if(ctx.message && ctx.message.mentions.users.first()) {
          user = ctx.message.mentions.users.first();
        } else {
          if(!(isNaN(args))) {
            if(!userGuild && this.client.users.fetch(args)) {
              user = await this.client.users.fetch(args).then(user => user);
            } else if(ctx.guild && ctx.guild.members.cache.get(args)) {
              user = ctx.guild.members.cache.get(args).user;
            }
          }

          if(!user) {
            if(ctx.guild) {
              if(ctx.guild.members.cache.find(user => user.displayName.toLowerCase() === args.toLowerCase() || user.displayName.toLowerCase().includes(args.toLowerCase()))) {
                user = ctx.guild.members.cache.find(user => user.displayName.toLowerCase() === args.toLowerCase() || user.displayName.toLowerCase().includes(args.toLowerCase())).user;
              } else if(ctx.guild.members.cache.find(u => u.user.tag.toLowerCase() === args.toLowerCase() || u.user.tag.toLowerCase().includes(args.toLowerCase()))) {
                user = ctx.guild.members.cache.find(u => u.user.tag.toLowerCase() === args.toLowerCase() || u.user.tag.toLowerCase().includes(args.toLowerCase())).user;
              }
            }

            if(!user) {
              if(!userGuild && this.client.users.cache.find(user => user.tag.toLowerCase() === args.toLowerCase() || user.tag.toLowerCase().includes(args.toLowerCase()))) {
                user = this.client.users.cache.find(user => user.tag.toLowerCase() === args.toLowerCase() || user.tag.toLowerCase().includes(args.toLowerCase()));
              } else if(!userGuild && this.client.users.cache.find(user => user.username.toLowerCase() === args.toLowerCase() || user.username.toLowerCase().includes(args.toLowerCase()))) {
                user = this.client.users.cache.find(user => user.username.toLowerCase() === args.toLowerCase() || user.username.toLowerCase().includes(args.toLowerCase()));
              }
            }
          }
        }
      } else {
        user = ctx.author;
      }
      
      return user ? user : ctx.author;
    } catch (err) {
      console.error(err);
      
      return ctx.author;
    }
  }
  
  public getChannel(ctx, args) {
    return ctx.guild.channels.cache.find((c) => c.id.includes(args.join(" ").replace(/<|#|>/g, ""))) ||
      ctx.message.guild.channels.cache.find((c) => c.name.toLowerCase().includes(args.join(" ").toLowerCase())) ||
      ctx.message.guild.channels.cache.get(args.join(" ")) ||
      false;
  }
  
  public getRole(): void {}
  
  public async getScreenShot(ctx: CommandContext, url: string) {
    const browser = puppeteer.launch({
      args: ["--no-sandbox"]
    });
    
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