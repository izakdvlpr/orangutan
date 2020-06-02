import { DiscordClient, DiscordEmbed, CommandContext } from "../";

import CommandUtils from "./CommandUtils";

export default class CommandVerify extends CommandUtils {    
  constructor(client: DiscordClient) {
    super(client);
  }
  
  public async verify(context: CommandContext, args: string[]): Promise<any> {
    const ClientNeedPerm = ({ need: false, perms: [] });
    const UserNeedPerm = ({ need: false, perms: [] });
    
    const sub = context.command.subCommands.find(s => s.name === args[0] || s.aliases.includes(args[0]))

    if(context.message.guild) {
      if(context.command.permissions.client.length) {
        await this.clientPermission(context.command.permissions.client, context, ClientNeedPerm);
      }
      
      if((!context.developer) && (context.command.permissions.user.length)) {
        await this.memberPermission(context.command.permissions.user, context, UserNeedPerm);
      }
    }    
    
    if (!ClientNeedPerm.need && !UserNeedPerm.need) {
      if(sub) {                  
        return sub.command(context, args.slice(1));
      } else if (!sub && context.command.subCommandsOnly) {
        return context.channel.send(this.embedHelpSubCommand(context));
      } else {
        return this.command(context, args);
      }
    } else {
      context = null;
      
      return false;
    }
  }
  
  private embedHelpSubCommand(context: CommandContext) {          
    const getUsage = (sub) => {
      if (sub.usage) {
        return `${context.prefix}${context.command.name} ${sub.name} ${sub.usage}`;
      } else {
        return `${context.prefix}${context.command.name} ${sub.name}`;
      }
    };
    
    return new DiscordEmbed(context.author)
      .setAuthor(context.t("errors:helpSubCommand.title", { name: context.command.name }), this.client.user.avatarURL())           
      .setDescription(context.t("errors:helpSubCommand.info"))
      .addField(context.t("errors:helpSubCommand.description"), context.t(`description:commands.${context.command.name}`))
      .addField(context.t("errors:helpSubCommand.fields.subCommnds"), context.command.subCommands.map((sub) => `\`${getUsage(sub)}\` ${context.t(`description:subcommands.${context.command.name}.${sub.name}`)}`).join("\n"))
      .addField(context.t("errors:helpSubCommand.fields.help"), [
        context.command.subCommands.map((sub) => `\`${context.prefix}help ${context.command.name} ${sub.name}\``).join("\n"), 
        " ",
        context.t("errors:helpSubCommand.support", { link: process.env.SUPPORT_LINK })
      ].join("\n"))
      .setThumbnail(this.client.user.avatarURL())
      .setFooter(context.author.tag, context.author.displayAvatarURL())
      .setTimestamp();
  }
  
  private clientPermission(perms, context, ClientNeedPerm, ERR_USAGE = ""): any {
    for (const perm of perms) {
      if(!(context.channel.permissionsFor(this.client.user).has(perm))) {        
        ClientNeedPerm.perms.push(perm)
      }
    }

    if (ClientNeedPerm.perms.length) {
      ClientNeedPerm.need = true;
      
      if(ClientNeedPerm.perms.length > 1) {
        ERR_USAGE = "errors:permissions.client.multiple"
      } else {
        ERR_USAGE = "errors:permissions.client.one"
      }      

      return context.channel.send(context.t(`${ERR_USAGE}`, { user: context.author.username, permission: ClientNeedPerm.perms.map(perm => `${context.t(`permissions:${perm}`)}`).join(", ") }))
    } else {
      return true;
    }
  }
  
  private memberPermission(perms, context, UserNeedPerm, ERR_USAGE = ""): any {
    for (const perm of perms) {
      if(!(context.channel.permissionsFor(context.author).has(perm))) {
        UserNeedPerm.perms.push(perm);
      }
    }

    if(UserNeedPerm.perms.length) {
      UserNeedPerm.need = true
      
      if(UserNeedPerm.perms.length > 1) {
        ERR_USAGE = "errors:permissions.user.multiple"
      } else {
        ERR_USAGE = "errors:permissions.user.one"
      }      

      return context.channel.send(context.t(`${ERR_USAGE}`, { user: context.author.username, permission: UserNeedPerm.perms.map(perm => `${context.t(`permissions:${perm}`)}`).join(", ") }))
    } else {
      return true;
    }
  }
  
  public command(context: CommandContext, args: string[]): void {}
}