import { DiscordClient, Command, CommandContext } from "@base";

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
  
  async commandUtils(command: any, verify = false) {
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
  
  public async commandVerify({ blacklist, developer }, message, command: Command, verify = false) {
    verify = await this.client.database.commands.verify(command.name);
    
    try {
      if(!verify) {
        await this.client.database.commands.add({ _id: command.name });
      }
            
      if(!(await this.client.database.clientUtils.verify(this.client.user.id))) {        
        await this.client.database.clientUtils.add({ _id:this.client.user.id });
      }
      
      const clientUtils: any = await this.client.database.clientUtils.get(this.client.user.id, 'developers maintenance');
      const cmd: any = await this.client.database.commands.get(command.name, 'maintenance');

      if(blacklist) {
        return {
          aproved: false,
          because: `**${message.author.username}**, i'm more sorry you were banned from using my commands.`
        }      
        
      } else if(command.cooldown.has(message.author.id) && (!developer)) {
        return {
          aproved: false,
          because: `**${message.author.username}**, await \`${moment.utc(command.cooldownTime).format('s[s]')}\` para executar este comando novamente..`
        }      
      } else if(command.devOnly) {
        if(!clientUtils.developers.includes(message.author.id)) {
          return  {
            aproved: false,
            because: `**${message.author.username}**, you are not allowed to use this command.`
          }
        }  
      } else if(command && !message.guild && command.guildOnly) {
        return  {
          aproved: false,
          because: `**${message.author.username}**, this command can only be used within and one server.`
        }
      } else if(cmd.maintenance && (!developer)) {
        return {
          aproved: false,
          because: `**${message.author.username}**, this command is under maintenance.`
        }
      } else if(clientUtils.maintenance && (!developer)) {
        return {
          aproved: false,
          because: `**${message.author.username}**, sorry but my system is currently under maintenance.`
        }
      }

      return {
        aproved: true
      };
    } catch (error) {
      console.error(error);
    };
  }
}