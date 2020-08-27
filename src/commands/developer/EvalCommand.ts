import { Message } from 'discord.js';
import { inspect } from 'util';

import { DiscordClient } from '@app';
import { Command, CommandContext } from '@command';

export default class EvalCommand extends Command {
  constructor(name: string, client: DiscordClient) {
    super(name, client);

    this.aliases = ['e'];
    this.category = 'developer';
    this.devOnly = true;
  }

  public async command(ctx: CommandContext, args: string[]): Promise<Message> {
    if (args[0]) {
      try {
        const code = args.join(' ');
        const evaledCode = await eval(code);
        let msgEvaled = `${evaledCode}`;
        const type = typeof evaledCode;

        if (type !== 'string') msgEvaled = inspect(evaledCode, { depth: 0 });

        return ctx.channel.send(`\`\`\`js\n${msgEvaled}\`\`\``);
      } catch (error) {
        return ctx.channel.send(`\`\`\`js\n${error.message}\`\`\``);
      }
    } else {
      return ctx.channel.send(`**${ctx.author.username}**, digite algo!`);
    }
  }
}
