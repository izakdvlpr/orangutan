import fs from 'fs';
import i18next, { i18n } from 'i18next';
import backend from 'i18next-node-fs-backend';
import path from 'path';

import { DiscordClient } from '@app';

export default class LanguageLoader {
  public client: DiscordClient;

  public language: i18n;

  constructor(client: DiscordClient) {
    this.client = client;
    this.language = i18next;
  }

  public load() {
    this.client.language = this.language;

    return this.inicializeLanguage().then(() =>
      this.client.logger.log(`System Language initialized!`, {
        tags: ['OrangutanLanguage'],
      }),
    );
  }

  private async inicializeLanguage(dirPath = 'locales'): Promise<void> {
    i18next.use(backend).init(
      {
        lng: 'pt',
        ns: [
          'commands',
          'events',
          'errors',
          'description',
          'categories',
          'permissions',
        ],
        preload: fs.readdirSync(path.join(__dirname, '..', dirPath)),
        fallbackLng: 'pt',
        backend: {
          loadPath: path.join(
            __dirname,
            '..',
            `${dirPath}/{{lng}}/{{ns}}.json`,
          ),
        },
        interpolation: {
          escapeValue: false,
        },
        returnEmptyString: false,
      },
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      (err, t) => {
        if (err) throw new Error(err);
      },
    );
  }
}
