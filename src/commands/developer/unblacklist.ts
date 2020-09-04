import { DiscordClient } from '@app';
import { Command, CommandContext } from '@command';

export default class UnBlacklistCommand extends Command {
  constructor(name: string, client: DiscordClient) {
    super(name, client);

    this.category = 'developer';
    this.devOnly = true;
  }

  public async command(ctx: CommandContext, args: string[]) {
    const input = args.join(' ');
    const user = this.client.users.cache.get(args[0]) || false;

    if (!input)
      return ctx.channel.send(
        ctx.t('commands:blacklist.unban.noArgs', { user: ctx.author.username }),
      );
    if (!user)
      return ctx.channel.send(
        ctx.t('commands:blacklist.unban.userNotFound', {
          user: ctx.author.username,
        }),
      );

    await this.client.controllers.developer.unblacklist(user.id);

    return ctx.channel.send(
      ctx.t('commands:blacklist.unban.unbannedUser', {
        user: ctx.author.username,
        target: user.tag,
      }),
    );
  }
}
