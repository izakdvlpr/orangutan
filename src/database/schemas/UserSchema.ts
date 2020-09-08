import { Schema } from 'mongoose';

export default new Schema({
  _id: {
    type: String,
    required: true,
  },
  money: {
    type: Number,
    default: 0,
  },
  lastDaily: {
    type: String,
    default: '0000000000000',
  },
  globalXp: {
    type: Number,
    default: 0,
  },
  globalLevel: {
    type: Number,
    default: 0,
  },
  personalText: {
    type: String,
    default:
      'Edite está mensagem no dashboard ou usando o comando personaltext.',
  },
  usedCommands: {
    type: Number,
    default: 0,
  },
  developer: {
    type: Boolean,
    default: false,
  },
  vip: {
    type: Boolean,
    default: false,
  },
  blacklisted: {
    type: Object,
    default: {
      reason: null,
      blacklister: false,
    },
  },
  favColor: {
    type: String,
    default: process.env.EMBED_COLOR,
  },
  background: {
    type: String,
    default: `${process.env.API_URL}/png/backgrounds/default.png`,
  },
  rep: {
    type: Number,
    default: 0,
  },
  lastRep: {
    type: Number,
    default: 0,
  },
});
