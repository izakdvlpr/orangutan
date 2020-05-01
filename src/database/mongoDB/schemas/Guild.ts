import { Schema } from "mongoose";

export default new Schema({
  _id: {    
    type: String,    
  },
  premium: {
    type: Boolean,
    default: false,
  },
  prefix: {
    type: String,
    default: process.env.DEFAULT_PREFIX,
  },
  language: {
    type: String,
    default: process.env.DEFAULT_LANGUAGE,
  },
  localCoins: {
    type: Array,
    default: [],
  },
  youtubeLimit: {
    type: Number,
    default: 0,
  },
  youtubeData: {
    type: Array,
    default: [],
  },
  youtubeVideos: {
    type: Array,
    default: [],
  },
});