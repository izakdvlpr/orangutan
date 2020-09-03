import moment from 'moment';

import { DiscordClient, DiscordEmbed } from '@app';
import { Command, CommandContext } from '@command';

export default class DailyCommand extends Command {
  constructor(name: string, client: DiscordClient) {
    super(name, client);

    this.aliases = [];
    this.category = 'economy';
  }

  public async command(ctx: CommandContext) {
    moment.locale(ctx.language);

    const userDB = await this.client.database.users.get(
      ctx.author.id,
      'money lastDaily',
    );

    const moneyCount = 250;
    const waitingTime = 3600000 * 6;

    const lastDate = moment.duration.format(
      [moment.duration(parseInt(userDB.lastDaily) + waitingTime - Date.now())],
      'hh[h]:mm[m]:ss[s]',
    );

    if (parseInt(userDB.lastDaily) + waitingTime <= Date.now()) {
      userDB.money += moneyCount;
      userDB.lastDaily = Date.now();
      userDB.save();

      ctx.channel.send(
        new DiscordEmbed(ctx.author).setDescription(
          ctx.t('commands:daily.collected', {
            money: moneyCount,
          }),
        ),
      );
    } else {
      return ctx.channel.send(
        new DiscordEmbed(ctx.author).setDescription(
          ctx.t('commands:daily.lastDate', {
            lastDate,
          }),
        ),
      );
    }
  }
}
