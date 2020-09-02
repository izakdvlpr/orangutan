import { DiscordClient, DiscordEmbed } from '@app';
import { Command, CommandContext } from '@command';

export default class AvatarCommand extends Command {
  constructor(name: string, client: DiscordClient) {
    super(name, client);

    this.aliases = ['profilepicture'];
    this.category = 'image';
  }

  public async command(ctx: CommandContext, args: string[]) {
    const user = await this.getUser(args, ctx, true);

    return ctx.channel.send(
      new DiscordEmbed(ctx.author)
        .setTitle(ctx.t('commands:avatar', { user: user.tag }))
        .setImage(user.avatarURL({ dynamic: true, size: 512 })),
    );
  }
}
