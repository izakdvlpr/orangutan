import { Mongoose, Model, Document } from 'mongoose';

export default class Repository {
  public mongoose: Mongoose;

  public model: Model<Document>;

  constructor(mongoose: Mongoose, model: Model<Document>) {
    if (!mongoose || !model) throw new Error('Mongoose model cannot be null.');

    this.mongoose = mongoose;
    this.model = typeof model === 'string' ? mongoose.model(model) : model;
  }

  public add(entity: any) {
    return this.model.create(entity);
  }

  public findOne(id: string, projection?: any) {
    return this.model.findById(id, projection);
  }

  public findAll() {
    return this.model.find({});
  }

  public async get(id: string, projection?: any) {
    return await this.findOne(id, projection).then(
      e => e || this.add({ _id: id }),
    );
  }

  public remove(id: string) {
    return this.model.findOneAndDelete({ _id: id });
  }

  public async verify(id: string) {
    return !!(await this.model.findOne({ _id: id }).then(e => {
      return e;
    }));
  }

  public update(id: string, entity: any) {
    return this.model.updateOne({ _id: id }, entity);
  }
}
