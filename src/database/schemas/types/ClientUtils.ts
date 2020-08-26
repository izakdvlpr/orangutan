import { Document } from 'mongoose';

export default interface IClientUtils extends Document {
  _id: string;
  maintenance: boolean;
  developers: string[];
  bans: string[];
}
