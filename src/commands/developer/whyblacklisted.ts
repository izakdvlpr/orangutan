import { DiscordClient } from '@app';
import { Command, CommandContext } from '@command';

export default class WhyBlacklistedCommand extends Command {
  constructor(name: string, client: DiscordClient) {
    super(name, client);

    this.aliases = [];
    this.category = 'developer';
    this.devOnly = true;
  }

  public async command(ctx: CommandContext, args: string[]) {}
}
