import { DiscordClient, DiscordEmbed, Command, CommandContext, Colors } from "../../";

export default class PrefixSet extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "prefix";
    this.aliases = ["setar"];
    this.category = "config"; 
    this.argsRequired = true; 
    this.invalidArgsMessage = "diga um prefix";
  }     
  
  public async command(ctx: CommandContext, args: string[]) {    
    const query = args.join(" ");            
  }
}