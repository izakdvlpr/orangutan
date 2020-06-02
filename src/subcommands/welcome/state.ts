import { DiscordClient, Command, CommandContext } from "@base";

export default class WelcomeState extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.parent = "welcome";
    this.aliases = ["estado"];
    this.category = "config";
    this.usage = "<on|off>";
  }
  
  public async command(ctx: CommandContext, args: string[]) {
    const input = args.join(" ");
    const verifyArguments = ['on', 'off'].includes(input);
    
    const guildDB: any = await this.client.database.guilds.model.findOne({ _id: ctx.guild.id });
    
    if(!verifyArguments) return ctx.channel.send(ctx.t("commands:welcome.state.noArgs", { user: ctx.author.username, prefix: ctx.prefix }))
    
    switch(input) {
      case "on":
        if(!guildDB.config.welcome.channel.id === null) return ctx.channel.send("desculpe mais para ativar voce precisa setar um canal.")
      
        guildDB.config.welcome.on = true;
        guildDB.save();
      
        ctx.channel.send(ctx.t("commands:welcome.state.on", { user: ctx.author.username, prefix: ctx.prefix }));
        break;
      case "off":
        guildDB.config.welcome.on = false;
        guildDB.save();  
      
        ctx.channel.send(ctx.t("commands:welcome.state.off", { user: ctx.author.username }));
        break;
    }        
  }
}