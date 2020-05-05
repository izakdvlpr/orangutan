//@ts-nocheck

import { DiscordClient, DiscordEmbed, Command, CommandContext } from "../../";

export default class PingCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["ms"];
    this.category = "bot";
    this.description = "Veja o tempo de respota que eu tenho para responder a meus comandos."    
  }

  public async command({ channel, t }: CommandContext) {      
    const pingDatabase = async () => {
      const init = Date.now();        
      await this.client.database.mongoose.connection.db.admin().ping();      
      return Date.now() - init;
    }        
    
    return ctx.channel.send(
      new DiscordEmbed()            
        .setDescription([
          `**WebSocket**: **\`${parseInt(this.client.ws.ping)}ms\`**`,
          `**Message**: **\`${parseInt(new Date() - ctx.message.createdAt)}ms\`**`,
          `**Database**: **\`${await pingDatabase()}ms\`**`
        ].join("\n"))
    )
  }
}