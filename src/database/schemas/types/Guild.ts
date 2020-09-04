import { Document } from 'mongoose';

export default interface IGuild extends Document {
  _id: string;
  premium: boolean;
  config: {
    prefix: string;
    language: string;
    level: {
      on: boolean;
      id: string;
      message: string;
    };
    deleteMessage: boolean;
    autorole: {
      on: boolean;
      id: string;
    };
    counter: {
      on: boolean;
      id: string;
    };
    filter: {
      links: boolean;
      invites: boolean;
      words: {
        on: boolean;
        list: string[];
      };
    };
    channels: {
      allowed: string[];
      locked: string[];
    };
    welcome: {
      on: boolean;
      id: string;
      message: string;
    };
    leave: {
      on: boolean;
      id: string;
      message: string;
    };
  };
}
