import Client from "@client";

import moment from "moment";

export default class Listener {
  public client: Client;
  
  constructor(client: Client) {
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
  
  public async commandVerify({ blacklist, developer }, message, command, verify = false) {
    verify = await this.client.database.commands.verify(command.name);
    
    try {
      if(!verify) {
        await this.client.database.commands.add({ _id: command.name });
      }
            
      if(!(await this.client.database.clientUtils.verify(this.client.user.id))) {        
        await this.client.database.clientUtils.add({ _id:this.client.user.id });
      }
      
      const clientUtils = await this.client.database.clientUtils.get(this.client.user.id, 'developers maintenance');
      const cmd = await this.client.database.commands.get(command.name, 'maintenance');

      if(blacklist) {
        return {
          aproved: false,
          because: `**${message.author.username}**, lamento mais você foi proibido de usar meus comandos.`
        }
      } else if(command.cooldown.has(message.author.id)) {        
        return {
          aproved: false,
          because: `**${message.author.username}**, espere \`${moment.utc(command.cooldownTime).format('s[s]')}\` para executar este comando novamente.`
        }
      } else if(command.developer) {
        if(!clientUtils.developers.includes(message.author.id)) {
          return  {
            aproved: false,
            because: `**${message.author.username}**, você não tem permissão para usar este comando.`
          }
        }
      } else if(cmd.maintenance && (!developer)) {
        return {
          aproved: false,
          because: `**${message.author.username}**, este comando se encontra em manuntenção.`
        }
      } else if(clientUtils.maintenance && (!developer)) {
        return {
          aproved: false,
          because: `**${message.author.username}**, desculpe mais meu sistema se encontra em manuntenção no momento.`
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