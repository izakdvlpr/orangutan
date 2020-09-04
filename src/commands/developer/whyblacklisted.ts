import { DiscordClient, DiscordEmbed } from '@app';
import { Command, CommandContext } from '@command';

export default class WhyBlacklistedCommand extends Command {
  constructor(name: string, client: DiscordClient) {
    super(name, client);

    this.category = 'developer';
    this.devOnly = true;
  }

  public async command(ctx: CommandContext) {
    const _users: any = await this.client.database.users.findAll();
    const list = _users
      .filter(user => user.blacklisted.blacklister === true)
      .map(user => `\`${this.client.users.cache.get(user._id).tag}\``)
      .join(', ');

    if (list)
      return ctx.channel.send(
        new DiscordEmbed(ctx.author)
          .setTitle(ctx.t('commands:blacklist.list.title'))
          .setDescription(
            [ctx.t('commands:blacklist.list.description'), ' ', list].join(
              '\n',
            ),
          )
          .setColor('#000000'),
      );

    return ctx.channel.send(
      new DiscordEmbed(ctx.author).setDescription(
        ctx.t('commands:blacklist.list.noList'),
      ),
    );
  }
}
