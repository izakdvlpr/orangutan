import { MessageEmbed, User } from 'discord.js';

export default class DiscordEmbed extends MessageEmbed {
  constructor(user?: User, data = {}) {
    super(data);

    this.setColor(process.env.EMBED_COLOR).setTimestamp();

    if (user) this.setFooter(user?.username, user?.displayAvatarURL());
  }
}
