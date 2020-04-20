import Client from "@client";
import Discord from "discord.js";

interface options {
  client: Client,
  message: Discord.Message,
  command: any,
  args: string[],
}

export default class CommandContext {
  public client: Client;
  public message: Discord.Message;
  public channel: Discord.TextChannel | Discord.DMChannel | Discord.NewsChannel;
  public guild: Discord.Guild;
  public author: Discord.User;
  public member: Discord.GuildMember;
  public command: any;
  public args: string[];

  constructor(options: options) {        
    this.client = options.client;
    this.message = options.message!;
    this.channel = options.message.channel!;
    this.guild = options.message.guild!;
    this.author = options.message.author!;
    this.member = options.message.member!;    
    this.command = options.command;
    this.args = options.args;
  }
}