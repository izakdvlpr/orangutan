import { Message } from 'discord.js';
import moment from 'moment';

import { DiscordClient } from '@app';
import { Command } from '@command';

import { IUser, IGuild } from '../../database/schemas/types';

export default class Listener {
  public client: DiscordClient;

  constructor(client: DiscordClient) {
    this.client = client;
  }

  async databaseView(message: Message) {
    try {
      if (!(await this.client.database.users.verify(message.author.id))) {
        await this.client.database.users.model.create({
          _id: message.author.id,
        });
      }

      if (
        !(message.guild
          ? await this.client.database.guilds.verify(message.guild.id)
          : true)
      ) {
        await this.client.database.guilds.model.create({
          _id: message.guild.id,
          prefix: process.env.PREFIX,
        });
      }

      return true;
    } catch (err) {
      this.client.logger.error(err, { tags: ['OrangutanListener'] });

      return false;
    }
  }

  async userUtils(user, verify = false) {
    verify = await this.client.database.users.verify(user.id);

    try {
      if (!verify) {
        await this.client.database.users.model.create({ _id: user.id });
      }

      return this.client.database.users.model.updateOne(
        { _id: user.id },
        { $inc: { usedCommands: 1 } },
      );
    } catch (err) {
      this.client.logger.error(err, { tags: ['OrangutanListener'] });
    }
  }

  async commandUtils(command, verify = false) {
    verify = await this.client.database.commands.verify(command.name);

    try {
      if (!verify) {
        await this.client.database.commands.model.create({ _id: command.name });
      }

      return this.client.database.commands.model.updateOne(
        { _id: command.name },
        { $inc: { usages: 1 } },
      );
    } catch (err) {
      console.error(err);
    }
  }

  async setExperienceUser(
    message: Message,
    userDocument: IUser,
    guildDocument: IGuild,
  ) {
    const delay = new Set();

    if (!delay.has(message.author.id)) {
      if (guildDocument.level) {
        const unBug = 910 * userDocument.globalLevel + 1;
        const xpRandom = Math.round(Math.random() * 15);

        if (userDocument.globalXp > unBug) {
          userDocument.globalXp += xpRandom - unBug;
          userDocument.globalLevel += 1;
          userDocument.save();

          delay.add(message.author.id);

          setTimeout(() => {
            delay.delete(message.author.id);
          }, 30 * 1000);

          message.channel.send(
            this.client.language.t('events:levelUp', {
              emoji: '✨',
              level: userDocument.globalLevel,
            }),
          );
        } else {
          userDocument.globalXp += xpRandom;
          userDocument.save();

          delay.add(message.author.id);

          setTimeout(() => {
            delay.delete(message.author.id);
          }, 30 * 1000);
        }
      }
    }
  }

  async commandVerify(
    { blacklisted, developer },
    message: Message,
    command: Command,
    verify = false,
  ) {
    verify = await this.client.database.commands.verify(command.name);

    try {
      if (!verify) {
        await this.client.database.commands.model.create({
          _id: command.name,
        });
      }

      if (
        !(await this.client.database.clientUtils.verify(
          String(this.client.user.id),
        ))
      ) {
        await this.client.database.clientUtils.model.create({
          _id: this.client.user.id,
        });
      }

      const clientUtils: any = await this.client.database.clientUtils.model.findById(
        this.client.user.id,
      );
      const commandDocument: any = await this.client.database.commands.model.findById(
        command.name,
      );

      if (blacklisted.blacklister) {
        return {
          aproved: false,
          because: this.client.language.t('events:userBlacklist', {
            user: message.author.username,
            reason: blacklisted.reason,
          }),
          sendEmbed: true,
          deleteMessage: false,
          cooldownDeleteMessage: 5000,
        };
      }

      if (command.cooldown.has(message.author.id) && !developer) {
        return {
          aproved: false,
          because: this.client.language.t('events:commandCooldown', {
            user: message.author.username,
            time: moment.utc(command.cooldownTime).format('s[s]'),
          }),
          sendEmbed: false,
          deleteMessage: true,
          cooldownDeleteMessage: 8000,
        };
      }

      if (command.devOnly) {
        if (!clientUtils.developers.includes(message.author.id)) {
          return {
            aproved: false,
            because: this.client.language.t('errors:devOnly', {
              user: message.author.username,
            }),
            sendEmbed: false,
            deleteMessage: true,
            cooldownDeleteMessage: 5000,
          };
        }
      } else if (command && !message.guild && command.guildOnly) {
        return {
          aproved: false,
          because: this.client.language.t('errors:guildOnly', {
            user: message.author.username,
          }),
          sendEmbed: true,
          deleteMessage: true,
          cooldownDeleteMessage: 7000,
        };
      } else if (commandDocument.maintenance && !developer) {
        return {
          aproved: false,
          because: this.client.language.t('events:commandMaintenance', {
            user: message.author.username,
          }),
          sendEmbed: true,
          deleteMessage: true,
          cooldownDeleteMessage: 8000,
        };
      } else if (clientUtils.maintenance && !developer) {
        return {
          aproved: false,
          because: this.client.language.t('events:clientMaintenance', {
            user: message.author.username,
          }),
          sendEmbed: true,
          deleteMessage: true,
          cooldownDeleteMessage: 10000,
        };
      }

      return {
        aproved: true,
      };
    } catch (error) {
      console.error(error);
    }
  }
}
