import { DiscordClient } from '@app';
import { Command, CommandContext } from '@command';

export default class BlacklistCommand extends Command {
  constructor(name: string, client: DiscordClient) {
    super(name, client);

    this.category = 'developer';
    this.devOnly = true;
  }

  public async command(ctx: CommandContext, args: string[]) {
    const input = args.join(' ');
    const reason = args.slice(1).join(' ');

    const user = this.client.users.cache.get(args[0]) || false;

    if (!input)
      return ctx.channel.send(
        ctx.t('commands:blacklist.ban.noArgs', { user: ctx.author.username }),
      );
    if (user === false)
      return ctx.channel.send(
        ctx.t('commands:blacklist.ban.userNotFound', {
          user: ctx.author.username,
        }),
      );

    const userDefined: any = await this.client.database.users.get(
      user.id,
      'blacklisted developer',
    );

    if (userDefined.blacklisted.blacklister === true)
      return ctx.channel.send(
        ctx.t('commands:blacklist.ban.bannedBefore', {
          user: ctx.author.username,
        }),
      );
    if (userDefined.developer === true)
      return ctx.channel.send(
        ctx.t('commands:blacklist.ban.userIsDev', {
          user: ctx.author.username,
        }),
      );
    if (!reason)
      return ctx.channel.send(
        ctx.t('commands:blacklist.ban.noReason', { user: ctx.author.username }),
      );

    await this.client.controllers.developer.blacklist(user.id, reason);

    return ctx.channel.send(
      ctx.t('commands:blacklist.ban.userBanned', {
        user: ctx.author.username,
        target: user.tag,
      }),
    );
  }
}
