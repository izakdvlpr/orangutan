import { DiscordClient, MongoDB, HTTPServer } from "../../";

import { readdirSync } from "fs";

export default class DiscordClasses {
  public client: DiscordClient;
  
  constructor(client: DiscordClient) {
    this.client = client;
  }
  
  public init() {
    this.inicializeCommands();
    this.inicializeSubCommands();
    this.inicializeListeners();
    this.inicializeDatabaseAndHTTPS();
  }
  
  private inicializeCommands(dirPath = "commands"): void {     
    readdirSync(`${__dirname}/../../${dirPath}`).forEach(folder => {
      readdirSync(`${__dirname}/../../${dirPath}/${folder}`).forEach(async (file) => {
        try {
          const CommandClass = (await import(`${__dirname}/../../${dirPath}/${folder}/${file}`)).default;
          const commandName = file.replace(/.ts/g, '').toLowerCase();
          const command = new CommandClass(commandName, this.client);                                                                                    
          
          this.client.commands.all.set(commandName, command);
        } catch (err) {
          console.error(err)
        }
      });
    });      
  }
  
  private inicializeSubCommands(dirPath = "subcommands"): void {     
    readdirSync(`${__dirname}/../../${dirPath}`).forEach(folder => {
      readdirSync(`${__dirname}/../../${dirPath}/${folder}`).forEach(async (file) => {
        try {
          const CommandClass = (await import(`${__dirname}/../../${dirPath}/${folder}/${file}`)).default;
          const commandName = file.replace(/.ts/g, '').toLowerCase();
          const command = new CommandClass(commandName, this.client);                                                                                    
          
          return this.client.commands.all.get(dirPath.split('/').pop()).subcommands.push(command);
        } catch (err) {
          console.error(err)
        }
      });
    });      
  }
  
  private inicializeListeners(dirPath = "listeners"): void {    
    readdirSync(`${__dirname}/../../${dirPath}`).forEach(async (file) => {
      try {        
        const ListenerClass = (await import(`${__dirname}/../../${dirPath}/${file}`)).default;
        const listener = new ListenerClass(this.client);
        
        const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);                                        
        listener.events.forEach(event => {
          this.client.on(event, (...args) => listener["on" + capitalize(event)](...args))
        });       
      } catch (err) {
        console.error(err);
      }
    });
  }
  
  private inicializeDatabaseAndHTTPS(): void {
    const mongoDB = new MongoDB();                
    const https = new HTTPServer(this.client);
        
    this.client.database = mongoDB;                 
    this.client.httpserver = https;
    
    mongoDB.start().then(() => console.log("[Database] Conneced!")).catch((e) => console.error(e));
    https.start();
  }
}