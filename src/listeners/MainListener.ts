import { DiscordClient, CommandContext, Listener } from "@base";

import { Message } from "discord.js";

const getMention = (id: any) => new RegExp(`^<@!?${id}>( |)$`);

export default class MainListener extends Listener {
  public client: DiscordClient;
  public events: string[];

  constructor(client: DiscordClient) {
    super(client);
    
    this.client = client;
    this.events = ["message", "ready"];
  }    
  
  public onReady(): void {        
    console.log("[ReadyEvent] Bot online :)");
  }
  
  public async onMessage(message: Message): Promise<void> {                
    if(!(this.client.database.guilds || this.client.database.users) || message.author.bot) return;
    if(message.channel.type === 'dm') return;
    
    const databaseVerify = await this.databaseView(message);
    if(databaseVerify) {
      const userDocument = message.author && this.client.database && await this.client.database.users.get(message.author.id, '');
      const guildDocument = message.guild && this.client.database && await this.client.database.guilds.get(message.guild.id, 'prefix language');
            
      const blacklist = userDocument.blacklist;
      const developer = userDocument.developer;
      
      const defautlPrefix = (guildDocument && guildDocument.prefix) || process.env.DEFAULT_PREFIX;
      const clientMention = message.guild ? message.guild.me.toString() : this.client.user.toString();
      const prefix = message.content.startsWith(clientMention) ? `${clientMention} ` : (message.content.startsWith(defautlPrefix) ? defautlPrefix : null);
      
      if(message.content.match(getMention(this.client.user.id))) message.channel.send('vagabunda');
            
      if(prefix) {                  
        const args = message.content.slice(prefix.length).trim().split(' ');
        const name = args.shift();
        const command = this.client.commands.all.find(command => command.name === name || command.aliases.includes(name));
  
        const { aproved, because } = await this.commandVerify({ blacklist, developer }, message, command);
        const context = new CommandContext({ client: this.client, prefix: defautlPrefix, message, command, args });
        
        if(command) {
          if(!(aproved)) {
            return (() => {
              if(blacklist && because || because) {
                message.channel.send(because)
              }
            })();
          }                     
          
          this.userUtils(message.author).then(() => {
            return this.commandUtils(command);
          });
      
          command.process(context, args);
          
          if(command.cooldownTime > 0) command.startCooldown(message.author.id);
        }
      } 
    }      
  }
}