import { MessageEmbed } from "discord.js";
import { Colors } from "../../";

export default class DiscordEmbed extends MessageEmbed {
  constructor(data = {}) {
    super(data);

    this.setColor(Colors.hex.default);    
  }
}