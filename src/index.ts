import dotenv from 'dotenv';
import path from 'path';

import { DiscordClient } from '@app';

if (process.env && process.env.NODE_ENV) {
  dotenv.config({
    path: path.join(__dirname, '..', `.env.${process.env.NODE_ENV}`),
  });
} else {
  dotenv.config({ path: path.join(__dirname, '..', '.env.development') });
}

const client = new DiscordClient();

client.start();
