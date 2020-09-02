import { MessageAttachment } from 'discord.js';

import { DiscordClient } from '@app';
import { Command, CommandContext } from '@command';

import { CanvasTemplates } from '@utils';

export default class ProfileCommand extends Command {
  constructor(name: string, client: DiscordClient) {
    super(name, client);

    this.aliases = ['perfil'];
    this.category = 'social';
  }

  public async command(ctx: CommandContext) {
    const profile = await CanvasTemplates.profile(ctx.author);

    return ctx.channel.send(new MessageAttachment(profile, 'profile.jpg'));
  }
}
