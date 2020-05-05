import { DiscordClient, Command, CommandContext } from "../../";

export default class MaintenanceList extends Command {    
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "maintenance";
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
    
    if(!query) return ctx.channel.send(ctx.t("commands:maintenance.set.noArgs", { user: ctx.author.username }));
    if(!command) return ctx.channel.send(ctx.t("commands:maintenance.set.commandNotFound", { user: ctx.author.username }));
    if(!commandVerify) return ctx.channel.send(ctx.t("commands:maintenance.set.commandNotVerify", { user: ctx.author.username }));
        
    if(commandDefined.maintenance) {
      await this.client.controllers.developer.maintenance(command.name, false);
      return ctx.channel.send(ctx.t("commands:maintenance.set.maintenanceFalse", { user: ctx.author.username, command: command.name }));
    } else {
      await this.client.controllers.developer.maintenance(command.name, true);            
      return ctx.channel.send(ctx.t("commands:maintenance.set.maintenanceTrue", { user: ctx.author.username, command: command.name }));
    }
  }
}