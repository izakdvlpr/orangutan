import { Schema } from "mongoose";

const User = {
  _id: {    
    type: String    
  },
  coins: {
    type: Number,
    default: 0,
  }
};

export default new Schema(User);