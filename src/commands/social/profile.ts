import { DiscordClient } from '@app';
import { Command, CommandContext } from '@command';

export default class profileCommand extends Command {
  constructor(name: string, client: DiscordClient) {
    super(name, client);

    this.aliases = ['perfil'];
    this.category = 'social';
  }

  public async command(ctx: CommandContext, args: string[]) {}
}
