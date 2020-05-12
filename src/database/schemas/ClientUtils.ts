import { Schema } from "mongoose";

export default new Schema({
  _id: {
    type: String,
  },
  maintenance: {
    type: Boolean,
    default: false,
  },
  developers: {
    type: Array,
    default: [],
  },
  bans: {
    type: Array,
    default: [],
  },
});
