import { Document } from 'mongoose';

export default interface IUser extends Document {
  _id: string;
  money: number;
  lastDaily: number;
  globalXp: number;
  globalLevel: number;
  personalText: string;
  usedCommands: number;
  developer: boolean;
  vip: boolean;
  blacklisted: { reason: string; blacklister: boolean };
  favColor: string;
  rep: number;
  lastRep: number;
}
