import { Schema } from "mongoose";

export default new Schema({
  _id: {
    type: String
  },
  maintenance: {
    type: Boolean,
    default: false
  },
  usages: {
    type: Number,
    default: 0
  }
});
