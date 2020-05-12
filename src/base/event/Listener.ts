import { DiscordClient, DiscordEmbed, Constants } from "../..";

import moment from "moment";
import random from "random";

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
  
  public async userUtils(user: any, verify = false): Promise<any> {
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
  
  public async commandUtils(message, command: any, verify = false): Promise<any> {
    verify = await this.client.database.commands.verify(command.name);
    
    try {
      if(!verify) {
        await this.client.database.commands.add({ _id: command.name });
      }
      
      this.messagesRandom(message);
      
      return this.client.database.commands.update(command.name, { $inc: { usages: 1 } })
    } catch (err) {
      console.error(err);
    }
  }
  
  public messagesRandom(message) {
    if(random.int(1, 9) === 1) {
      return message.channel.send(
        new DiscordEmbed()
          .setAuthor(this.client.user.username, this.client.user.displayAvatarURL(), process.env.VOTE_LINK)
          .setDescription(this.client.language.t("events:messagesRandom.vote", { emoji: Constants.FOXY_EMOJI, user: message.author.username, link: process.env.VOTE_LINK }))
      )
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
          because: this.client.language.t("events:userBlacklist", { user: message.author.username, reason: blacklisted.reason }),
          sendEmbed: false,
          colorEmbed: Constants.FOXY_COLOR,
          cooldownDeleteMessage: 5000
        }              
      } else if(command.cooldown.has(message.author.id) && (!developer)) {      
        return {
          aproved: false,
          because: this.client.language.t("events:commandCooldown", { user: message.author.username, time: moment.utc(command.cooldownTime).format("s[s]") }),
          sendEmbed: false,
          colorEmbed: Constants.FOXY_COLOR,
          cooldownDeleteMessage: 8000
        }      
      } else if(command.devOnly) {
        if(!clientUtils.developers.includes(message.author.id)) {
          return {
            aproved: false,
            because: this.client.language.t("errors:devOnly", { user: message.author.username }),
            sendEmbed: false,
            colorEmbed: Constants.FOXY_COLOR,
            cooldownDeleteMessage: 5000
          }
        }  
      } else if(command && !message.guild && command.guildOnly) {
        return  {
          aproved: false,
          because: this.client.language.t("errors:guildOnly", { user: message.author.username }),
          sendEmbed: true,
          colorEmbed: Constants.FOXY_COLOR,
          cooldownDeleteMessage: 7000
        }            
      } else if(cmd.maintenance && (!developer)) {
        return {
          aproved: false,
          because: this.client.language.t("events:commandMaintenance", { user: message.author.username }),
          sendEmbed: true,
          colorEmbed: Constants.FOXY_COLOR,
          cooldownDeleteMessage: 8000
        }
      } else if(clientUtils.maintenance && (!developer)) {
        return {
          aproved: false,
          because: this.client.language.t("events:clientMaintenance", { user: message.author.username }),
          sendEmbed: true,
          colorEmbed: Constants.FOXY_COLOR,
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