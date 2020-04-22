import { Schema } from "mongoose";

export default new Schema({
  _id: {    
    type: String,    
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
    type: Map,
    default: {
      id: String,
      coins: Number,
    }
  },
});