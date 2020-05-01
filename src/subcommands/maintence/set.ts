import { DiscordClient, Command, CommandContext, Colors } from "../../";

export default class MaintenceSet extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "maintence";
    this.aliases = ["setar"];
    this.usage = "[commandName]";
    this.category = "config";     
    this.description = "Julgar o comando.";
  }     
  
  public async command(ctx: CommandContext, args: string[]) {    
    const query = args.join(" ");
    const command: any = args[0] ? this.client.commands.find(cmd => cmd.name.toLowerCase() === query.toLowerCase() || cmd.aliases && cmd.aliases.includes(query.toLowerCase())) : false;
    const commandVerify = await this.client.database.commands.verify(command.name);
    const commandDefined: any = await this.client.database.commands.get(command.name, "maintenance");
    
    if(!query) return ctx.channel.send(`**${ctx.author.username}**, diga o comando que será condenado a manutenção.`);      
    if(!command) return ctx.channel.send(`**${ctx.author.username}**, esse comando não foi encontrado, tente novamente.`);      
    if(!commandVerify) return ctx.channel.send(`**${ctx.author.username}**, esse comando não foi registrado no banco de dados.`);            
        
    if(commandDefined.maintenance) {
      await this.client.controllers.developer.maintenance(command.name, false);
      return ctx.channel.send(`**${ctx.author.username}**, o comando \`${command.name}\` saiu da manutenção.`);
    } else {
      await this.client.controllers.developer.maintenance(command.name, true);            
      return ctx.channel.send(`**${ctx.author.username}**, o comando \`${command.name}\` entrou para a manutenção.`);
    }
  }
}