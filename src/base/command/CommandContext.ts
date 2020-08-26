import {
  Message,
  TextChannel,
  DMChannel,
  NewsChannel,
  Guild,
  User,
  GuildMember,
} from 'discord.js';
import { TFunction } from 'i18next';

import { DiscordClient } from '@app';
import { Command } from '@command';

export default class CommandContext {
  public client?: DiscordClient;

  public prefix?: string;

  public developer?: boolean;

  public message?: Message;

  public channel?: TextChannel | DMChannel | NewsChannel;

  public language?: string;

  public guild?: Guild;

  public author?: User;

  public member?: GuildMember;

  public command?: Command;

  public args?: string[];

  public t?: TFunction;

  constructor(options: CommandContext) {
    this.client = options.client;
    this.prefix = options.prefix;
    this.developer = options.developer;
    this.message = options.message!;
    this.channel = options.message.channel!;
    this.guild = options.message.guild!;
    this.language = options.language;
    this.author = options.message.author!;
    this.member = options.message.member!;
    this.command = options.command;
    this.args = options.args;
    this.t = options.client.language.getFixedT(options.language);
  }
}
