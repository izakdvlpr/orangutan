import { DiscordClient, DiscordEmbed } from '@app';
import { Command, CommandContext } from '@command';

export default class HelpCommand extends Command {
  constructor(name: string, client: DiscordClient) {
    super(name, client);

    this.aliases = ['h', 'ajuda', 'commands'];
    this.category = 'bot';
  }

  public async command(ctx: CommandContext, args: string[]) {
    const embed = new DiscordEmbed(ctx.author);

    const { config }: any = await this.client.database.guilds.get(
      ctx.guild.id,
      'config',
    );

    const command = args[0]
      ? this.client.commands
          .filter(cmd => cmd.category !== 'Developer')
          .find(
            cmd =>
              cmd.name.toLowerCase() === args[0].toLowerCase() ||
              (cmd.aliases && cmd.aliases.includes(args[0].toLowerCase())),
          )
      : false;

    if (command) return this.commandHelp(ctx, command);

    const validCommands = this.client.commands.filter(
      c => !(c.category === 'developer'),
    );
    const categories = validCommands
      .map(c => c.category)
      .filter((v, i, a) => a.indexOf(v) === i);

    categories
      .sort((a, b) =>
        ctx.t(`categories:${a}`).localeCompare(ctx.t(`categories:${b}`)),
      )
      .forEach(category => {
        const commands = validCommands
          .filter(c => c.category === category)
          .sort((a, b) => a.name.localeCompare(b.name))
          .map(c => `\`${c.name}\``)
          .join(' **|** ');

        return embed
          .setAuthor(this.client.user.username, this.client.user.avatarURL())
          .setDescription(
            [
              ctx.t('commands:help.description', { prefix: config.prefix }),
              ' ',
              ctx.t('commands:help.support', {
                link: process.env.SUPPORT_LINK,
              }),
            ].join('\n'),
          )
          .addField(
            `**${ctx.t(`categories:${category}`)}** [**${
              validCommands.filter(c => c.category === category).size
            }**]:`,
            commands,
          )
          .setFooter(ctx.t('commands:help.footer', { prefix: ctx.prefix }))
          .setThumbnail(this.client.user.avatarURL());
      });

    return ctx.channel.send(embed);
  }

  private async commandHelp(ctx: CommandContext, command: Command) {
    const { name, aliases, category, subCommandsOnly, guildOnly } = command;
    const { usages }: any = await this.client.database.commands.get(
      name,
      'usages',
    );

    return ctx.channel.send(
      new DiscordEmbed(ctx.author)
        .setAuthor(name || null, this.client.user.avatarURL())
        .setDescription(
          [
            ctx.t('commands:help.command.description.ctx', {
              description:
                ctx.t(`description:commands.${name}`) ||
                ctx.t('commands:help.command.description.none'),
            }),
            ' ',
            ctx.t('commands:help.command.usage.ctx', {
              usage:
                `\`${ctx.prefix + name}\`` ||
                ctx.t('commands:help.command.usage.none'),
            }),
            ctx.t('commands:help.command.category', {
              category: ctx.t(`categories:${category}`)
                ? ctx.t(`categories:${category}`)
                : null,
            }),
            ctx.t('commands:help.command.needGuild.ctx', {
              guildOnly: guildOnly
                ? ctx.t('commands:help.command.needGuild.true')
                : ctx.t('commands:help.command.needGuild.false'),
            }),
            ctx.t('commands:help.command.aliases.ctx', {
              aliases: aliases.length
                ? aliases.map(aliases => `\`${aliases}\``).join(' **|** ')
                : ctx.t('commands:help.command.aliases.none'),
            }),
            ctx.t('commands:help.command.usages', {
              usages: Number(usages).toLocaleString(),
            }),
          ].join('\n'),
        )
        .setFooter(
          subCommandsOnly
            ? ctx.t('commands:help.command.subcommands.usage', {
                prefix: ctx.prefix,
                name,
              })
            : ' ',
        )
        .setThumbnail(this.client.user.avatarURL()),
    );
  }
}
