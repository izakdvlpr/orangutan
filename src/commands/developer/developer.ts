import { DiscordClient, DiscordEmbed, Command, CommandContext } from "@base";

export default class DeveloperCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["dev", "setdev"];
    this.category = "developer";
    this.requirements.devOnly = true;
  }  
  
  async command(ctx: CommandContext, args: string[]): Promise<void> {    args.slice(0).join(' ');          
    if(!args.slice(0).join(' ') < 1) {
      if(args[0] === "--set") {
        ''
      } else if(args[0] === "--del") {
      
        ''      
      } else if(args[0] === "--list" || args[0] === "--all") {
        const users = await this.client.database.users.findAll({});
        const developers = users
          .filter(user => user.developer === true)
          .map(user => `\`${this.client.users.cache.get(user._id).tag} (${this.client.users.cache.get(user._id).id})\``)
          .join(', ');
        
        ctx.channel.send(new DiscordEmbed()
          .setTitle('Developers')
          .setDescription(developers)
        )
      } else {
       ctx.channel.send(`**${ctx.author.username}**, invalid option, try again.`) 
      }        
    } else {
      ctx.channel.send(`**${ctx.author.username}**, choose an option: \`--set, --del, --list or --all\`.`)
    }    
  } 
}
