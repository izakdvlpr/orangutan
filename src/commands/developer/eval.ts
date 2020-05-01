import { DiscordClient, Command, CommandContext } from "@base";

import { inspect } from "util";

export default class EvalCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["e"];
    this.category = "developer";
    this.devOnly = true;
  }  
  
  public async command(ctx: CommandContext, args: string[]): Promise<void> {
    if(args[0]) {
      try {
        let code = args.join(" ");
        let evaledCode = await eval(code);
        let msgEvaled = `${evaledCode}`;
        let type = typeof evaledCode;
        
        if(type !== "string") msgEvaled = inspect(evaledCode, { depth: 0 });                        

        ctx.channel.send(`\`\`\`js\n${msgEvaled}\`\`\``);        
      } catch(error) {                            
        ctx.channel.send(`\`\`\`js\n${error.message}\`\`\``);        
      }
    } else {
      ctx.channel.send(`**${ctx.author.username}**, digite algo!`)
    }
  } 
}