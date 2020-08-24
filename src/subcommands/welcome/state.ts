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
    const verifyArguments = ["on", "off"].includes(input);
    
    const guildDB: any = await this.client.database.guilds.get(ctx.guild.id, "config");
    
    if(!verifyArguments) return ctx.channel.send(ctx.t("commands:welcome.state.noArgs", { user: ctx.author.username, prefix: ctx.prefix }))
    
    switch(input) {
      case "on":
        if(guildDB.config.welcome.channel.id === null) return ctx.channel.send(ctx.t("commands:welcome.state.verifyChannelId", { user: ctx.author.username, prefix: ctx.prefix, parent: this.parent }))
        if(guildDB.config.welcome.on === true) return ctx.channel.send(ctx.t("commands:welcome.state.verifyStatusOn", { user: ctx.author.username, prefix: ctx.prefix }));
      
        await this.client.database.guilds.update(ctx.guild.id, { $set: { "config.welcome.on": true } });
        
        ctx.channel.send(ctx.t("commands:welcome.state.on", { user: ctx.author.username, prefix: ctx.prefix }));
        
        break;
      case "off":
        if(guildDB.config.welcome.on === false) return ctx.channel.send(ctx.t("commands:welcome.state.verifyStatusOff", { user: ctx.author.username, prefix: ctx.prefix }));  
      
        await this.client.database.guilds.update(ctx.guild.id, { $set: { "config.welcome.on": false } });
        
        ctx.channel.send(ctx.t("commands:welcome.state.off", { user: ctx.author.username }));
        
        break;
    }        
  }
}