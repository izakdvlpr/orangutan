import { DiscordClient } from "@base";

import i18next, { i18n } from "i18next";
import backend from "i18next-node-fs-backend";
import { readdirSync } from "fs";
import { join } from "path";

export default class LanguageLoader {  
  public client: DiscordClient;
  public language: i18n;
  
  constructor(client: DiscordClient) {    
    this.client = client;
    this.language = i18next;
  }
  
  public load(): Promise<void> {    
    this.client.language = this.language;      
    return this.inicializeLanguage().then(() => this.client.log(`System Language initialized!`, { tags: ["i18next"] }));
  }
  
  private async inicializeLanguage(dirPath = "locales"): Promise<void> {        
    i18next.use(backend);
    i18next.init({
      lng: "pt",
      ns: [
        "commands",
        "events",
        "errors",
        "description",
        "categories",
        "permissions"
      ],
      preload: readdirSync(join(__dirname, "..", dirPath)),
      fallbackLng: "pt",      
      backend: {
        loadPath: join(__dirname, "..", `${dirPath}/{{lng}}/{{ns}}.json`)
      },
      interpolation: {
        escapeValue: false
      },
      returnEmptyString: false
    }, (err, t) => {
      if(err) throw new Error(err);      
    });
  }
}