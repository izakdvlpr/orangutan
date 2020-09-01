import { DiscordClient } from '@app';

import CommandContext from './CommandContext';
import CommandManager from './CommandManager';

export default class CommandUtils extends CommandManager {
  public client: DiscordClient;

  constructor(client: DiscordClient) {
    super(client);

    this.client = client;
  }

  public getChannel(ctx: CommandContext, args: string[]) {
    return (
      ctx.guild.channels.cache.find(c =>
        c.id.includes(args.join(' ').replace(/<|#|>/g, '')),
      ) ||
      ctx.message.guild.channels.cache.find(c =>
        c.name.toLowerCase().includes(args.join(' ').toLowerCase()),
      ) ||
      ctx.message.guild.channels.cache.get(args.join(' ')) ||
      false
    );
  }

  public getUser(ctx: CommandContext, args: string[]) {
    return (
      ctx.guild.members.cache.find(c =>
        c.id.includes(args.join(' ').replace(/<|#|>/g, '')),
      ) ||
      ctx.message.guild.members.cache.find(c =>
        c.displayName.toLowerCase().includes(args.join(' ').toLowerCase()),
      ) ||
      ctx.message.guild.members.cache.get(args.join(' ')) ||
      false
    );
  }
}
