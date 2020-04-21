import { Schema } from "mongoose";

const User = {
  _id: {    
    type: String    
  },
  globalCoins: {
    type: Number,
    default: 0,
  }
};

export default new Schema(User);