import { CommandContext } from "@base";

export default class DiscordUtils {
  static cleanContent(str: string, ctx) {
    return str
      .replace(/@(everyone|here)/g, '\u200b$1')
      .replace(/<@!?[0-9]+>/g, input => {
        const id = input.replace(/<|!|>|@/g, '')
        if (ctx.channel.type === 'dm' || ctx.channel.type === 'group') {
          const user = ctx.client.users.cache.get(id)
          return user ? user.username : input
        }

        const member = ctx.channel.guild.members.cache.get(id)
        if (member) {
          return `@${member.displayName}`
        } else {
          const user = ctx.client.users.cache.get(id)
          return user ? user.username : input
        }
      })
      .replace(/<#[0-9]+>/g, input => {
        const channel = ctx.client.channels.cache.get(input.replace(/<|#|>/g, ''))
        return channel ? channel.name : input
      })
      .replace(/<@&[0-9]+>/g, input => {
        if (ctx.channel.type === 'dm' || ctx.channel.type === 'group') return input
        const role = ctx.guild.roles.cache.get(input.replace(/<|@|>|&/g, ''))
        return role ? role.name : input
      })
  }
}
