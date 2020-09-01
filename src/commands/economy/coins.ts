import { DiscordClient } from '@app';
import { Command, CommandContext } from '@command';

export default class CoinsCommand extends Command {
  constructor(name: string, client: DiscordClient) {
    super(name, client);

    this.aliases = ['moedas'];
    this.category = 'economy';
  }

  public async command(ctx: CommandContext, args: string[]) {
    const mentioned = ctx.message.mentions.users.first()
      ? ctx.message.mentions.users.first()
      : ctx.author;

    const userDB = await this.client.database.users.get(ctx.author.id, 'money');
    const mentionedDB = await this.client.database.users.get(
      mentioned.id,
      'money',
    );

    const message = ctx.message.mentions.users.first()
      ? ctx.t('commands:money.mention.yes', {
          user: mentioned.username,
          coins: mentionedDB.money,
        })
      : ctx.t('commands:money.mention.no', {
          user: ctx.author.username,
          coins: userDB.money,
        });

    return ctx.channel.send(message);
  }
}
