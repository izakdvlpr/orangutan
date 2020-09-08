import { MessageAttachment } from 'discord.js';

import { DiscordClient, DiscordEmbed } from '@app';
import { Command, CommandContext } from '@command';

import { CanvasTemplates } from '@utils';

export default class ProfileCommand extends Command {
  constructor(name: string, client: DiscordClient) {
    super(name, client);

    this.aliases = ['perfil'];
    this.category = 'social';
  }

  public async command(ctx: CommandContext, args: string[]) {
    const user = await this.getUser(ctx, args);

    if (user.bot === true) {
      return ctx.channel.send(
        new DiscordEmbed(ctx.author).setDescription(
          ctx.t('commands:profile.isBot'),
        ),
      );
    }

    const userDB = await this.client.database.users.get(
      user.id,
      'money globalXp globalLevel personalText favColor background rep',
    );
    const profile = await CanvasTemplates.profile(ctx.t, user, userDB);

    return ctx.channel.send(new MessageAttachment(profile, 'profile.jpg'));
  }
}
