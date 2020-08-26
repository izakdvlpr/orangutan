import { DiscordClient } from '@app';

import CommandContext from './CommandContext';
import CommandVerify from './CommandVerify';

export default class Command extends CommandVerify {
  public name: string;

  public client: DiscordClient;

  public aliases: string[];

  public category: string;

  public usage: string;

  public devOnly: boolean;

  public guildOnly: boolean;

  public permissions: { client: string[]; user: string[] };

  public cooldownTime: number;

  public cooldown: Set<string>;

  constructor(name: string, client: DiscordClient) {
    super(client);

    this.name = name;
    this.client = client;
    this.aliases = [];
    this.category = 'normal';
    this.usage = '';
    this.devOnly = false;
    this.guildOnly = true;
    this.permissions = {
      client: ['SEND_MESSAGES', 'USE_EXTERNAL_EMOJIS'],
      user: [],
    };
    this.cooldownTime = 3000;
    this.cooldown = new Set();
  }

  public startCooldown(user: any): void {
    this.cooldown.add(user);

    setTimeout(() => {
      this.cooldown.delete(user);
    }, this.cooldownTime);
  }

  public async process(context: CommandContext, args: string[]): Promise<any> {
    try {
      return this.verify(context, args);
    } catch (err) {
      this.client.logger.error(err, { tags: ['CommandError'] });

      return context.channel.send(
        context.t('errors:commandError', {
          user: context.author.username,
          type: err.message,
        }),
      );
    }
  }

  public asJSON(t, command = this) {
    const { name, aliases, category, guildOnly } = command;

    const defaultPrefix = process.env.DISCORD_PREFIX;

    return {
      name,
      description: t(`description:commands.${name}`),
      usage: defaultPrefix + command.name,
      category,
      needGuild: guildOnly,
      aliases: aliases && aliases.length ? aliases : undefined,
    };
  }

  public command(context: CommandContext, args: string[]): void {}
}
