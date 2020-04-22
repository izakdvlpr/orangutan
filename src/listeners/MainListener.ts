import Client from "@client";

import Listener from "../structures/Listener";
import { CommandContext } from "../structures/cmd";

import { Message } from "discord.js";

const getMention = (id: any) => new RegExp(`^<@!?${id}>( |)$`);

export default class MainListener extends Listener {
  public client: Client;
  public names: string[];

  constructor(client: Client) {
    super(client);
    
    this.names = ["message"];
    this.client = client;
  }
  
  public async event(message: Message): Promise<void> {
    if(!(this.client.database.guilds || this.client.database.users) || message.author.bot) return;
    if(message.channel.type === 'dm') return;
    
    const databaseVerify = await this.databaseView(message);
    if(databaseVerify) {
      const userDocument = message.author && this.client.database && await this.client.database.users.get(message.author.id, '');
      const guildDocument = message.guild && this.client.database && await this.client.database.guilds.get(message.guild.id, 'prefix language');
      
      const language = (guildDocument && guildDocument.language) || process.env.DEFAULT_LANGUAGE;
      const blacklist = userDocument.blacklist;
      const developer = userDocument.developer;
      
      const defautlPrefix = (guildDocument && guildDocument.prefix) || process.env.DEFAULT_PREFIX;
      const clientMention = message.guild ? message.guild.me.toString() : this.client.user.toString();
      const prefix = message.content.startsWith(clientMention) ? `${clientMention} ` : (message.content.startsWith(defautlPrefix) ? defautlPrefix : null);
      
      if(message.content.match(getMention(this.client.user.id))) message.channel.send('vagabunda');
  
      if(prefix) {                  
        const args = message.content.slice(prefix.length).trim().split(/ +/g);            
        const insert = args.shift().toLowerCase();
        const command = this.client.commands.get(insert) || this.client.commands.get(this.client.aliases.get(insert));            
  
        if(command) {
          const { aproved, because } = await this.commandVerify({ blacklist, developer }, message, command);                             

          if(!(aproved)) {
            return (() => {
              if(blacklist && because || because) {
                message.channel.send(because)
              }
            })();
          }
           
          const context: CommandContext = new CommandContext({
            client: this.client,
            message,
            command,
            args,
            language
          });
          
          this.userUtils(message.author).then(() => {
            return this.commandUtils(command);
          });
      
          command.process(context);
          
          if(command.cooldownTime > 0) command.startCooldown(message.author.id);
        }
      } 
    }      
  }
}