import { Schema } from 'mongoose';

export default new Schema({
  _id: String,
  prefix: {
    type: String,
    default: process.env.PREFIX,
  },
  coins: [String],
  level: {
    type: Boolean,
    default: false,
  },
});
