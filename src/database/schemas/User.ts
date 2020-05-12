import { Schema } from "mongoose";

export default new Schema({
  _id: {    
    type: String,  
  },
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
  usedCommands: {
    type: Number,
    default: 0,
  },
  rank: {
    type: Object,
    default: {
      coins: 0,
      xp: 0,
      level: 0,
    },
  },
});