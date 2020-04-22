import Client from "@client";

import i18next from "i18next";
import translationBackend from "i18next-node-fs-backend" ;

export default class Translator {
  public client: Client;
  
  constructor(client: Client) {
    this.client = client;
  }
  
  public start(): void {
    this.inicializeTranslator()
      .then(() => console.log("[Translator] Loader successfully."))
      .catch((e) => console.error(e));
  }
  
  private async inicializeTranslator(): Promise<boolean> {
    try {
      i18next
        .use(translationBackend)
        .init({
          ns: ["commands", "marc"],
          preload: ["en-US"],
          fallbackLng: "en-US",
          backend: { loadPath: `/locales/{{lng}}/{{ns}}.json` },
          interpolation: { escapeValue: false },
          returnEmptyString: false
        });
      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  }    
}

