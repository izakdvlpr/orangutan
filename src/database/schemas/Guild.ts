import { Schema } from 'mongoose';

export default new Schema({
  _id: {
    type: String,
    required: true,
  },
  premium: {
    type: Boolean,
    default: false,
  },
  config: {
    type: Object,
    default: {
      prefix: process.env.DEFAULT_PREFIX,
      language: process.env.DEFAULT_LANGUAGE,
      level: {
        on: false,
        message: '**{userName}**, você subiu para o level: `{level}`',
      },
      deleteMessage: false,
      autorole: {
        on: false,
        id: null,
      },
      counter: {
        on: false,
        id: null,
      },
      filter: {
        links: false,
        invites: false,
        words: {
          on: false,
          list: [],
        },
      },
      channels: {
        allowed: [],
        locked: [],
      },
      welcome: {
        on: false,
        id: null,
        message: '**{userName}**, seja bem vindo ao servidor **{guildName}**.',
      },
      leave: {
        on: false,
        id: null,
        message: '**{userName}**, saiu do servidor espero que volte algum dia.',
      },
    },
  },
});
