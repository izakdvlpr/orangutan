import { Schema } from 'mongoose';

export default new Schema({
  _id: { type: String, required: true },
  prefix: { type: String, default: process.env.PREFIX },
  level: { type: Boolean, default: false },
  language: { type: String, default: 'pt' },
});
