import { Schema } from "mongoose";

export default new Schema({
  _id: {    
    type: String,    
  },
  premium: {
    type: Boolean,
    default: false,
  },  
  config: {
    type: Object,
    default: {
      prefix: process.env.DEFAULT_PREFIX,
      language: process.env.DEFAULT_LANGUAGE,
      coins: {
        local: {
          on: false,
          users: [],
        },
      },      
      autorole: {
        on: false,
        id: null,
      },
      counter: {
        on: false,
        channel: null,
      },
      filter: {
        links: false,
        invites: false,
        words: {
          on: false,
          list: []
        },
      },
      welcome: {
        on: false,
        channel: null,
        message: null,
        embed: false,
        private: false,
      },
      leave: {
        on: false,
        channel: null,
        message: null,
        embed: false,
        private: false,
      },
      youtube: {
        limit: 0,
        data: [],
        videos: [],
      }
    }
  }  
});