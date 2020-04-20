import Client from "@client";
import { CommandContext } from "../structures/cmd";

import Discord from "discord.js";

export default class MainListener {
  public client: Client;
  public names: string[];

  constructor(client: Client) {
    this.names = ['message'];
    this.client = client;
  }
  
  public event(message: Discord.Message): void {
    if(message.channel.type === 'dm' || message.author.bot) return;
            
    const defautlPrefix = process.env.DISCORD_PREFIX;
    const clientMention = message.guild ? message.guild.me.toString() : this.client.user.toString();
    const prefix = message.content.startsWith(clientMention) ? `${clientMention} ` : (message.content.startsWith(defautlPrefix) ? defautlPrefix : null);

    if(prefix) {                  
      const args = message.content.slice(prefix.length).trim().split(/ +/g);            
      const insert = args.shift().toLowerCase();
      const command = this.client.commands.get(insert) || this.client.commands.get(this.client.aliases.get(insert));            

      if(command) { 
        const context: CommandContext = new CommandContext({
          client: this.client,
          message,
          command,
          args
        });
    
        return command.process(command, context);
      }
    }            
  }
}