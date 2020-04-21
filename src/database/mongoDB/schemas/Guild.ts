import { Schema } from "mongoose";

const Guild = {
  _id: {    
    type: String    
  },  
  localCoins: {
    type: Map,
    default: {
      id: null,
      coins: 0,
    }
  }
};

export default new Schema(Guild);