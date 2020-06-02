import { MessageEmbed } from "discord.js";

import { Constants } from "../../";

export default class DiscordEmbed extends MessageEmbed {
  constructor(data = {}) {
    super(data);

    this.setColor(Constants.COLORS.FOXY);    
  }
}