import { DiscordClient } from '@app';

import CommandContext from './CommandContext';
import CommandUtils from './CommandUtils';

export default class CommandVerify extends CommandUtils {
  constructor(client: DiscordClient) {
    super(client);
  }

  public async verify(context: CommandContext, args: string[]): Promise<any> {
    const ClientNeedPerm = { need: false, perms: [] };
    const UserNeedPerm = { need: false, perms: [] };

    if (context.message.guild) {
      if (context.command.permissions.client.length) {
        await this.clientPermission(
          context.command.permissions.client,
          context,
          ClientNeedPerm,
        );
      }

      if (!context.developer && context.command.permissions.user.length) {
        await this.memberPermission(
          context.command.permissions.user,
          context,
          UserNeedPerm,
        );
      }
    }

    if (!ClientNeedPerm.need && !UserNeedPerm.need) {
      return this.command(context, args);
    }

    context = null;

    return false;
  }

  private clientPermission(
    perms,
    context,
    ClientNeedPerm,
    ERR_USAGE = '',
  ): any {
    for (const perm of perms) {
      if (!context.channel.permissionsFor(this.client.user).has(perm)) {
        ClientNeedPerm.perms.push(perm);
      }
    }

    if (ClientNeedPerm.perms.length) {
      ClientNeedPerm.need = true;

      if (ClientNeedPerm.perms.length > 1) {
        ERR_USAGE = 'errors:permissions.client.multiple';
      } else {
        ERR_USAGE = 'errors:permissions.client.one';
      }

      return context.channel.send(
        context.t(`${ERR_USAGE}`, {
          user: context.author.username,
          permission: ClientNeedPerm.perms
            .map(perm => `${context.t(`permissions:${perm}`)}`)
            .join(', '),
        }),
      );
    }
    return true;
  }

  private memberPermission(perms, context, UserNeedPerm, ERR_USAGE = ''): any {
    for (const perm of perms) {
      if (!context.channel.permissionsFor(context.author).has(perm)) {
        UserNeedPerm.perms.push(perm);
      }
    }

    if (UserNeedPerm.perms.length) {
      UserNeedPerm.need = true;

      if (UserNeedPerm.perms.length > 1) {
        ERR_USAGE = 'errors:permissions.user.multiple';
      } else {
        ERR_USAGE = 'errors:permissions.user.one';
      }

      return context.channel.send(
        context.t(`${ERR_USAGE}`, {
          user: context.author.username,
          permission: UserNeedPerm.perms
            .map(perm => `${context.t(`permissions:${perm}`)}`)
            .join(', '),
        }),
      );
    }
    return true;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public command(context: CommandContext, args: string[]): void {}
}
