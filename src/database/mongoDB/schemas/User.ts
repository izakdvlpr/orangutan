import { Schema } from "mongoose";

export default new Schema({
  _id: {    
    type: String,  
  },
  blacklist: {
    type: Boolean,
    default: false,
  },  
  developer: {
    type: Boolean,
    default: false,
  },  
  usedCommands: {
    type: Number,
    default: 0,
  },
  globalCoins: {
    type: Number,
    default: 0,
  },
});