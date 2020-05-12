import { DiscordClient, CommandContext, Listener, DiscordEmbed } from "@base";

import { Message } from "discord.js";

const GET_MENTION = (id) => { return new RegExp(`^<@!?${id}>( |)$`) }

export default class MainListener extends Listener {
  public client: DiscordClient;
  public events: string[];

  constructor(client: DiscordClient) {
    super(client);
    
    this.client = client;
    this.events = ["message", "ready"];
  }    
  
  public async onReady() {                
    setInterval(() => 
      this.client.user.setPresence({
        status: "idle",
        activity: {
          name:`@Foxy help │ ${Number(this.client.users.cache.size).toLocaleString()} users! ❤ │ Skr skr skr 777 bro faz sol! │ ${Number(this.client.guilds.cache.size).toLocaleString()} guilds 👌`        
        }
      })            
    , 6000);
    
    this.client.log("Foxy online!", { tags: ["DiscordConnected"] })    
  }    
  
  public async onMessage(message: Message) {                
    if(!(this.client.database.guilds || this.client.database.users) || message.author.bot) return;    
    
    const databaseVerify = await this.databaseView(message);
    
    if(databaseVerify) {
      const userDocument: any = await this.client.database.users.get(message.author.id, "blacklisted developer");
      const guildDocument: any = await this.client.database.guilds.get(message.guild.id, "config");
            
      const prefix = guildDocument.config.prefix || process.env.DEFAULT_PREFIX;
      const language = guildDocument.config.language || process.env.DEFAULT_LANGUAGE;
      
      const blacklisted = userDocument.blacklisted;
      const developer = userDocument.developer;      
      
      const prefixes = [prefix, `<@${this.client.user.id}>`, `<@!${this.client.user.id}>`];
      const verifyPrefix = prefixes.find(prefix => message.content.startsWith(prefix));
      
      if(message.content.match(GET_MENTION(this.client.user.id))) return message.channel.send(`oi **${message.author.username}** seu totoso.`).catch(() => { });    
            
      if(typeof verifyPrefix === "string" && (message.content.length > verifyPrefix.length)) {                  
        const args = message.content.slice(verifyPrefix.length).trim().split(" ");
        const name = args.shift();
        const command = this.client.commands.find(command => command.name === name || command.aliases.includes(name));
  
        const { aproved, because, sendEmbed, colorEmbed, cooldownDeleteMessage } = await this.commandVerify({ blacklisted, developer }, message, args, command);
        const context = new CommandContext({ client: this.client, prefix, developer, language, message, command, args });
        
        if(command) {
          if(!(aproved)) {
            return (() => {
              if(blacklisted.blacklister && because || because) {
                message.channel.send(
                  sendEmbed ? new DiscordEmbed().setDescription(because).setColor(colorEmbed).setFooter(message.author.username, message.author.displayAvatarURL()).setTimestamp() : because
                ).then(last => {
                  return last.delete({
                    timeout: cooldownDeleteMessage
                  });
                });
              }
            })();
          }
                  
          this.userUtils(message.author).then(() => this.commandUtils(message, command));
          
          command.process(context, args);
          
          if(command.cooldownTime > 0) command.startCooldown(message.author.id);
        }
      } 
    }      
  }
}