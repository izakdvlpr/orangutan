import moment from 'moment';

import { DiscordClient, DiscordEmbed } from '@app';
import { Command, CommandContext } from '@command';

export default class BotinfoCommand extends Command {
  constructor(name: string, client: DiscordClient) {
    super(name, client);

    this.aliases = ['bi', 'bot'];
    this.category = 'bot';
  }

  public async command(ctx: CommandContext) {
    const { developers }: any = await this.client.database.clientUtils.get(
      this.client.user.id,
      'developers',
    );
    const { config }: any = await this.client.database.guilds.get(
      ctx.guild.id,
      'config',
    );

    const developersList = developers
      .map(dev => {
        return this.client.users.cache.get(dev).tag;
      })
      .join(', ');

    const embed = new DiscordEmbed(ctx.author)
      .setAuthor(this.client.user.username, this.client.user.avatarURL())
      .setDescription(
        [
          ctx.t('commands:botinfo.description', {
            user: ctx.author.username,
            id: this.client.user.id,
            permissions: 8,
            guilds: this.client.guilds.cache.size.toLocaleString(),
            users: this.client.users.cache.size.toLocaleString(),
            commands: this.client.commands.size.toLocaleString(),
            channels: this.client.channels.cache.size.toLocaleString(),
          }),
          ' ',
        ].join('\n'),
      )
      .setThumbnail(this.client.user.avatarURL({ format: 'png' }))
      .addField(
        ctx.t('commands:botinfo.principalInformation.title'),
        [
          ctx.t('commands:botinfo.principalInformation.prefix', {
            prefix: config.prefix,
          }),
          ctx.t('commands:botinfo.principalInformation.developers', {
            developers: developersList,
          }),
          ctx.t('commands:botinfo.principalInformation.upTime', {
            emoji: '',
            uptime: moment
              .duration(this.client.uptime)
              .format('D[d]:H[h]:m[m]:s[s]'),
          }),
          ctx.t('commands:botinfo.principalInformation.createdAt', {
            emoji: '',
            data: moment(this.client.user.createdAt).format('L'),
          }),
        ].join('\n'),
        true,
      )
      .addField(
        ctx.t('commands:botinfo.otherLinks.title'),
        [
          ctx.t('commands:botinfo.otherLinks.invite', {
            id: this.client.user.id,
            permissions: 8,
          }),
          ctx.t('commands:botinfo.otherLinks.dashboard', {
            url: 'https://orangutanbot.ml',
          }),
          ctx.t('commands:botinfo.otherLinks.github', {
            url: 'https://github.com/OrangutanBot',
          }),
          ctx.t('commands:botinfo.otherLinks.support', {
            url: `${process.env.SUPPORT_LINK}`,
          }),
        ].join('\n'),
        true,
      );

    return ctx.channel.send(embed);
  }
}
