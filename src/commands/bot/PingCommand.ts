import { Message } from 'discord.js';

import { DiscordClient } from '@app';
import { Command, CommandContext } from '@command';

export default class PingCommand extends Command {
  constructor(name: string, client: DiscordClient) {
    super(name, client);

    this.aliases = ['ms', 'pong'];
    this.category = 'bot';
  }

  public async command(ctx: CommandContext): Promise<Message> {
    return ctx.channel.send(
      // eslint-disable-next-line radix
      ctx.t('commands:ping', { ms: parseInt(String(this.client.ws.ping)) }),
    );
  }
}
