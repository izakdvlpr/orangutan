import { DiscordClient, Command, CommandContext } from "@base";

export default class DeveloperSet extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["setar"];
    this.argsRequired = true;
    this.invalidArgsMessage = 'Informe um usuário para prosseguir!'    
  }
  
  async command(ctx: CommandContext, args: string[]): Promise<void> {
    ctx.channel.send('oi')
  }
}
