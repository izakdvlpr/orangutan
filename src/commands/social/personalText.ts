import { DiscordClient, DiscordEmbed } from '@app';
import { Command, CommandContext } from '@command';

export default class PersonalTextCommand extends Command {
  constructor(name: string, client: DiscordClient) {
    super(name, client);

    this.aliases = ['description'];
    this.category = 'social';
  }

  public async command(ctx: CommandContext, args: string[]) {
    const text = args.join(' ');

    if (!text) {
      return ctx.channel.send(
        new DiscordEmbed(ctx.author).setDescription(
          ctx.t('commands:personalText.noArgs'),
        ),
      );
    }

    if (text.length > 300) {
      return ctx.channel.send(
        new DiscordEmbed(ctx.author).setDescription(
          ctx.t('commands:personalText.limit'),
        ),
      );
    }

    return await this.client.database.users
      .update(ctx.author.id, {
        personalText: text,
      })
      .then(() => {
        ctx.channel.send(
          new DiscordEmbed(ctx.author).setDescription(
            ctx.t('commands:personalText.success'),
          ),
        );
      });
  }
}
