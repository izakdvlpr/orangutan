import { Document } from 'mongoose';

export default interface IGuild extends Document {
  _id: string;
  prefix: string;
  level: boolean;
  language: string;
}
