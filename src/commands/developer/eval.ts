import { DiscordClient, Command, CommandContext } from "@base";

import { inspect } from "util";

export default class EvalCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["e"];
    this.category = "developer";
    this.requirements.devOnly = true;    
  }  
  
  async command(ctx: CommandContext, args: string[]): Promise<void> {
    if(args[0]) {
      try {
        let code = args.join(" ");
        let evaledCode = await eval(code);
        let msgEvaled = `${evaledCode}`;
        let type = typeof evaledCode;
        
        if(type !== "string") msgEvaled = inspect(evaledCode, { depth: 0 });                
        if(code.length > 1010) code = code.slice(0, 1010) + '[...]';
        if(msgEvaled.length > 1010) msgEvaled = msgEvaled.slice(0, 1010) + '[...]';

        ctx.channel.send(`\`\`\`js\n${msgEvaled}\`\`\``);        
      } catch(error) {
        let messageError = error.stack;
        
        if(messageError.length > 1010) messageError = messageError.slice(0, 1010) + '[...]';                          
        
        ctx.channel.send(`\`\`\`js\n${messageError}\`\`\``);        
      }
    } else {
      ctx.channel.send(`**${ctx.author.username}**, digite algo!`)
    }
  } 
}