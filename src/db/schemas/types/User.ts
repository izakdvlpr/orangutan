import { Document } from 'mongoose';

export default interface IUser extends Document {
  _id: string;
  blacklisted: {
    reason: string;
    blacklister: boolean;
  };
  developer: boolean;
  vip: boolean;
  usedCommands: number;
  coins: number;
  xp: number;
  level: number;
}
