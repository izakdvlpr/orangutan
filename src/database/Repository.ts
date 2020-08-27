import { Mongoose, Model, Document } from 'mongoose';

export default class Repository {
  public mongoose: Mongoose;

  public model: Model<Document>;

  constructor(mongoose: Mongoose, model: Model<Document>) {
    if (!mongoose || !model) throw new Error('Mongoose model cannot be null.');

    this.mongoose = mongoose;

    if (typeof model === 'string') {
      this.model = mongoose.model(model);
    } else {
      this.model = model;
    }
  }

  public async verify(id: string) {
    return !!(await this.model.findOne({ _id: id }).then(e => {
      return e;
    }));
  }
}
