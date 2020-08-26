import { Message } from 'discord.js';

import { DiscordClient } from '@app';
import { CommandContext } from '@command';

const GET_MENTION = (id: string) => {
  return new RegExp(`^<@!?${id}>( |)$`);
};

export default class MainListener {
  public client: DiscordClient;

  public events: string[];

  constructor(client: DiscordClient) {
    this.client = client;
    this.events = ['ready'];
  }

  public async onReady(): Promise<void> {
    const presences: any = [
      {
        activity: {
          name: `${this.client.guilds.cache.size} Guilds | @Orangutan help`,
          type: 'LISTENING',
        },
      },
      {
        activity: {
          name: `${this.client.users.cache.size} Users | @Orangutan help`,
          type: 'WATCHING',
        },
      },
      {
        activity: {
          name: `@Orangutan help | https://orangutanbot.ml`,
          type: 'PLAYING',
        },
      },
      {
        activity: {
          name: process.env.SUPPORT_LINK,
          type: 'LISTENING',
        },
      },
    ];

    setInterval(() => {
      return this.client.user.setPresence(
        presences[Math.floor(Math.random() * presences.length)],
      );
    }, 7000);

    this.client.logger.log(
      `I am currently connected to ${this.client.guilds.cache.size} server (s) helping ${this.client.users.cache.size} users on ${this.client.channels.cache.size} channels.`,
      {
        tags: ['OrangutanConnected'],
      },
    );
  }

  public async onMessage(message: Message): Promise<void | Message> {
    if (message.author.bot) return;

    const prefix = '!';

    const prefixes = [
      prefix,
      `<@${this.client.user.id}>`,
      `<@!${this.client.user.id}>`,
    ];
    const verifyPrefix = prefixes.find(prefix =>
      message.content.startsWith(prefix),
    );

    if (message.content.match(GET_MENTION(this.client.user.id)))
      return message.channel.send('cavalo voador');

    if (
      typeof verifyPrefix === 'string' &&
      message.content.length > verifyPrefix.length
    ) {
      const args = message.content.slice(verifyPrefix.length).trim().split(' ');
      const name = args.shift();
      const command = this.client.commands.find(
        command => command.name === name || command.aliases.includes(name),
      );

      const context = new CommandContext({
        client: this.client,
        prefix,
        message,
        command,
        args,
      });

      if (command) {
        command
          .process(context, args)
          .catch(e =>
            this.client.logger.error(String(e), { tags: ['ListenersError'] }),
          );

        if (command.cooldownTime > 0) command.startCooldown(message.author.id);
      }
    }
  }
}
