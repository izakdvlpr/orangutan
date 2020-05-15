//@ts-nocheck

import { DiscordClient, Command, CommandContext } from "../../";

export default class PingCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["ms", "pong"];
    this.category = "bot";    
  }

  public async command(ctx: CommandContext) {      
    return ctx.channel.send(ctx.t("commands:ping", { ms: parseInt(this.client.ws.ping) }))
  }
}