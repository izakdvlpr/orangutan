import Client from "@client";
import { Command, CommandContext } from "../../structures/cmd";

import { inspect } from "util";

export default class EvalCommand extends Command {
  constructor(client: Client) {
    super(client, {
      name: "eval",
      aliases: ["e", "terminal"],
      category: "developer",
      usage: {
        txt: "none",
        need: "none",
      },
      requirements: {
        devOnly: true,
        guildOnly: true,
      },
      permissions: {
        client: [],
        user: [],
      },      
      cooldownTime: 3000
    });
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