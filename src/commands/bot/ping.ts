//@ts-nocheck

import { DiscordClient, Command, CommandContext } from "../../";

import { Message } from "discord.js";

export default class PingCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["ms", "pong"];
    this.category = "bot";    
  }

  public async command(ctx: CommandContext): Promise<Message> {      
    return ctx.channel.send(ctx.t("commands:ping", { ms: parseInt(this.client.ws.ping) }))
  }
}