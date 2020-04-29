import { DiscordClient, Command, CommandContext } from "@base";

export default class WelcomeCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["bv"];
    this.category = "config"; 
    this.description = "Defina uma mensagem e um canal, quando um usuário entrar no servidor uma mensagem personalizada será enviada no canal de boas vindas.";
    this.subCommandsOnly = true;   
  }
}