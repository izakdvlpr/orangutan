import { MessageEmbed } from 'discord.js';
import { config } from "dotenv";

config();

export default class DiscordEmbed extends MessageEmbed {
  constructor(data = {}) {
    super(data);

    this.setColor(process.env.DEFAULT_COLOR);    
  }
}