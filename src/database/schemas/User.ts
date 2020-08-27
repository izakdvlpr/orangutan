import { Schema } from 'mongoose';

export default new Schema({
  _id: String,
  blacklisted: {
    type: Object,
    default: {
      reason: null,
      blacklister: false,
    },
  },
  developer: {
    type: Boolean,
    default: false,
  },
  vip: {
    type: Boolean,
    default: false,
  },
  usedCommands: {
    type: Number,
    default: 0,
  },
  coins: {
    type: Number,
    default: 0,
  },
  xp: {
    type: Number,
    default: 0,
  },
  level: {
    type: Number,
    default: 0,
  },
});
