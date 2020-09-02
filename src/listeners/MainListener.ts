import { Message } from 'discord.js';

import { DiscordClient, DiscordEmbed } from '@app';
import { CommandContext } from '@command';
import { Listener } from '@event';

const GET_MENTION = (id: string) => {
  return new RegExp(`^<@!?${id}>( |)$`);
};

export default class MainListener extends Listener {
  public client: DiscordClient;

  public events: string[];

  constructor(client: DiscordClient) {
    super(client);

    this.client = client;
    this.events = ['message', 'ready'];
  }

  public async onReady() {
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
          name: `@Orangutan help | orangutanbot.ml`,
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
      `Connected to ${this.client.guilds.cache.size} servers helping ${this.client.users.cache.size} users on ${this.client.channels.cache.size} channels`,
      {
        tags: ['OrangutanReady'],
      },
    );
  }

  public async onMessage(message: Message) {
    if (message.author.bot) return;
    if (message.channel.type === 'dm') return;

    const databaseVerify = await this.databaseView(message);

    if (databaseVerify) {
      const userDocument: any = await this.client.database.users.get(
        message.author.id,
        'blacklisted developer globalXp globalLevel',
      );
      const guildDocument: any = await this.client.database.guilds.get(
        message.guild.id,
        'config',
      );

      const language =
        guildDocument.config.language || process.env.DEFAULT_LANGUAGE;
      const { blacklisted, developer } = userDocument;

      const prefix = guildDocument.config.prefix || process.env.DEFAULT_PREFIX;
      const prefixes = [
        prefix,
        `<@${this.client.user.id}>`,
        `<@!${this.client.user.id}>`,
      ];
      const verifyPrefix = prefixes.find(prefix =>
        message.content.startsWith(prefix),
      );

      if (message.content.match(GET_MENTION(this.client.user.id)))
        return message.channel.send(
          this.client.language.t('events:clientMention', {
            emoji: '🦧',
            user: message.author.username,
            prefix,
          }),
        );

      if (
        typeof verifyPrefix === 'string' &&
        message.content.length > verifyPrefix.length
      ) {
        const args = message.content
          .slice(verifyPrefix.length)
          .trim()
          .split(' ');
        const name = args.shift();
        const command = this.client.commands.find(
          command => command.name === name || command.aliases.includes(name),
        );

        const context = new CommandContext({
          client: this.client,
          prefix,
          developer,
          message,
          language,
          command,
          args,
        });

        const {
          aproved,
          because,
          sendEmbed,
          deleteMessage,
          cooldownDeleteMessage,
        } = await this.commandVerify(
          { blacklisted, developer },
          message,
          command,
        );

        if (command) {
          if (
            guildDocument.config.deleteMessage &&
            message.guild.me.hasPermission(['MANAGE_MESSAGES'])
          )
            message.delete();

          if (!aproved) {
            return (() => {
              if ((blacklisted.blacklister && because) || because) {
                message.channel
                  .send(
                    sendEmbed
                      ? new DiscordEmbed(message.author)
                          .setDescription(because)
                          .setTimestamp()
                      : because,
                  )
                  .then(last => {
                    return (
                      deleteMessage &&
                      last.delete({
                        timeout: cooldownDeleteMessage || 5000,
                      })
                    );
                  });
              }
            })();
          }

          this.userUtils(message.author).then(() => this.commandUtils(command));

          command.process(context, args).catch(e =>
            this.client.logger.error(String(e), {
              tags: ['OrangutanListenerError'],
            }),
          );

          if (command.cooldownTime > 0)
            command.startCooldown(message.author.id);
        }
      }

      this.setExperienceUser(message, userDocument, guildDocument);
    }
  }
}
