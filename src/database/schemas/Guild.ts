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
        on: false,
        users: [],
      },      
      ranks: {
        on: false,
        level: {
          users: [],
        },
        xp: {
          users: [],
        }
      },
      messageDelete: false,            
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
      channels: {
        allowed: [],
        locked: []
      },
      welcome: {        
        on: false,
        channel: {
          on: false,
          id: null
        },
        private: {
          on: false,
        },
        message: null,
        embed: false,    
      },
      leave: {
        on: false,
        channel: {
          on: false,
          id: null
        },
        private: {
          on: false,
        },
        message: null,
        embed: false, 
      },
      youtube: {
        limit: 0,
        data: [],
        videos: [],
      }
    }
  }  
});