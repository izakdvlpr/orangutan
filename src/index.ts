import 'moment-duration-format';
import 'canvas';

import { ClientOptions } from 'discord.js';
import dotenv from 'dotenv';
import path from 'path';

import { DiscordClient } from '@app';

import CanvasUtils from './utils/CanvasUtils';

let canvasLoaded = false;
try {
  CanvasUtils.initializeHelpers();
  canvasLoaded = true;
} catch (e) {}

const CLIENT_OPTIONS: ClientOptions = {
  // fetchAllMembers: false,
  disableMentions: 'everyone',
  canvasLoaded,
};

if (process.env && process.env.NODE_ENV) {
  dotenv.config({
    path: path.join(__dirname, '..', `.env.${process.env.NODE_ENV}`),
  });
} else {
  dotenv.config({ path: path.join(__dirname, '..', '.env.development') });
}

const client = new DiscordClient(CLIENT_OPTIONS);

client.start();
