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
    });
  }
  
  async command(ctx: CommandContext, args: string[]): Promise<void> {
    if(args[0]) {
      try {
        const code = args.join(" ");
        const evaledCode = await eval(code);
        let msgEvaled = `${evaledCode}`;
        const type = typeof evaledCode;
        
        if(type !== "string") msgEvaled = inspect(evaledCode, { depth: 0 });                

        ctx.channel.send(`\`\`\`js\n${msgEvaled}\`\`\``);        
      } catch(error) {                             
        ctx.channel.send(`\`\`\`js\n${error}\`\`\``);        
      }
    } else {
      ctx.channel.send(`**${ctx.author.username}**, digite algo!`)
    }
  } 
}