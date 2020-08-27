import { Document } from 'mongoose';

export default interface ICommand extends Document {
  _id: string;
  maintenance: boolean;
  usages: number;
}
