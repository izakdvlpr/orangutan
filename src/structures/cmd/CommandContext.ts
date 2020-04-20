import Client from "@client";
import { Message, TextChannel, DMChannel, NewsChannel, Guild, User, GuildMember } from "discord.js";

interface options {
  client: Client,
  message: Message,
  command: any,
  args: string[],
}

export default class CommandContext {
  public client: Client;
  public message: Message;
  public channel: TextChannel | DMChannel | NewsChannel;
  public guild: Guild;
  public author: User;
  public member: GuildMember;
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