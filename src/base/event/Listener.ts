import { DiscordClient, Command, Colors } from "../..";

import moment from "moment";

export default class Listener {
  public client: DiscordClient;
  
  constructor(client: DiscordClient) {
    this.client = client;
  }
  
  public async databaseView(message: any): Promise<boolean> {
    try {      
      if(!(await this.client.database.users.verify(message.author.id))) {
        await this.client.database.users.add({ _id: message.author.id });
      }
      
      if(!(message.guild ? await this.client.database.guilds.verify(message.guild.id) : true)) {
        await this.client.database.guilds.add({ _id: message.guild.id });
      }
      
      return true;
    } catch (err) {
      console.error(err);
      
      return false;
    }
  }
  
  async userUtils(user: any, verify = false): Promise<any> {
    verify = await this.client.database.users.verify(user.id);
    
    try {
      if(!verify) {
        await this.client.database.users.add({ _id: user.id })
      }
      
      return this.client.database.users.update(user.id, { $inc: { usedCommands: 1 } });
    } catch (err) {
      console.error(err);
    }
  }
  
  async commandUtils(command: any, verify = false): Promise<any> {
    verify = await this.client.database.commands.verify(command.name);
    
    try {
      if(!verify) {
        await this.client.database.commands.add({ _id: command.name });
      }
      
      return this.client.database.commands.update(command.name, { $inc: { usages: 1 } })
    } catch (err) {
      console.error(err);
    }
  }
  
  public async commandVerify({ blacklisted, developer }, message, args, command, verify = false) {    
    verify = await this.client.database.commands.verify(command.name);
    
    try {
      if(!verify) {
        await this.client.database.commands.add({ _id: command.name });
      }
            
      if(!(await this.client.database.clientUtils.verify(this.client.user.id))) {        
        await this.client.database.clientUtils.add({ _id:this.client.user.id });
      }
      
      const clientUtils: any = await this.client.database.clientUtils.get(this.client.user.id, "developers maintenance");
      const cmd: any = await this.client.database.commands.get(command.name, "maintenance");

      if(blacklisted.blacklister) {
        return {
          aproved: false,
          because: `**${message.author.username}**, i"m more sorry you were banned from using my commands. Reason for ban: \`${blacklisted.reason}\``,
          sendEmbed: false,
          colorEmbed: Colors.hex.error,
          cooldownDeleteMessage: 5000
        }              
      } else if(command.cooldown.has(message.author.id) && (!developer)) {      
        return {
          aproved: false,
          because: `**${message.author.username}**, espere \`${moment.utc(command.cooldownTime).format("s[s]")}\` para executar este comando novamente..`,
          sendEmbed: false,
          colorEmbed: Colors.hex.warning,
          cooldownDeleteMessage: 8000
        }      
      } else if(command.devOnly) {
        if(!clientUtils.developers.includes(message.author.id)) {
          return  {
            aproved: false,
            because: `**${message.author.username}**, you are not allowed to use this command.`,
            sendEmbed: false,
            colorEmbed: Colors.hex.error,
            cooldownDeleteMessage: 5000
          }
        }  
      } else if(command && !message.guild && command.guildOnly) {
        return  {
          aproved: false,
          because: `**${message.author.username}**, this command can only be used within and one server.`,
          sendEmbed: true,
          colorEmbed: Colors.hex.error,
          cooldownDeleteMessage: 7000
        }
      } else if(command.argsRequired === true && !args.length) {
        return {
          aproved: false,
          because: `**${message.author.username}**, ${command.invalidArgsMessage}`,
          sendEmbed: true,
          colorEmbed: Colors.hex.error,
          cooldownDeleteMessage: 10000,
        }        
      } else if(cmd.maintenance && (!developer)) {
        return {
          aproved: false,
          because: `**${message.author.username}**, this command is under maintenance.`,
          sendEmbed: true,
          colorEmbed: Colors.hex.error,
          cooldownDeleteMessage: 8000
        }
      } else if(clientUtils.maintenance && (!developer)) {
        return {
          aproved: false,
          because: `**${message.author.username}**, sorry but my system is currently under maintenance.`,
          sendEmbed: true,
          colorEmbed: Colors.hex.error,
          cooldownDeleteMessage: 10000
        }
      }

      return {
        aproved: true
      }
    } catch (error) {
      console.error(error);
    }
  }
}