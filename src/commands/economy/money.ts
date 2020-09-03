import { DiscordClient, DiscordEmbed } from '@app';
import { Command, CommandContext } from '@command';

export default class MoneyCommand extends Command {
  constructor(name: string, client: DiscordClient) {
    super(name, client);

    this.aliases = ['balance', 'coins'];
    this.category = 'economy';
  }

  public async command(ctx: CommandContext) {
    const mentioned = ctx.message.mentions.users.first()
      ? ctx.message.mentions.users.first()
      : ctx.author;

    if (mentioned.bot === true) {
      return ctx.channel.send(
        new DiscordEmbed(ctx.author).setDescription(
          ctx.t('commands:money.isBot'),
        ),
      );
    }

    const userDB = await this.client.database.users.get(ctx.author.id, 'money');
    const mentionedDB = await this.client.database.users.get(
      mentioned.id,
      'money',
    );

    const message = ctx.message.mentions.users.first()
      ? ctx.t('commands:money.mention.yes', {
          coins: mentionedDB.money,
        })
      : ctx.t('commands:money.mention.no', {
          coins: userDB.money,
        });

    return ctx.channel.send(
      new DiscordEmbed(ctx.author).setDescription(message),
    );
  }
}
