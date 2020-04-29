import { DiscordClient, Command } from "@base";

export default class YoutubeCommand extends Command {
  constructor(name, client: DiscordClient) {
    super(name, client);
    
    this.aliases = ["yt"];
    this.category = "config"; 
    this.description = "Envia no chat definido as notificações de vídeos novos de um certo canal predeterminado."   
    this.subCommandsOnly = true;    
  }
}