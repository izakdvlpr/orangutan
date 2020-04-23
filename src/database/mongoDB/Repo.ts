import Repository from "../Repository";

import { Mongoose, Model, Document } from "mongoose";
import transformProps from "transform-props";

const castToString = (arg: string) => arg;

export default class Repo extends Repository {
  public mongoose: Mongoose;
  public model: Model<Document, {}>;
  
  constructor(mongoose: Mongoose, model: Model<Document, {}>) {
    super();

    if(!mongoose || !model) throw new Error("Mongoose model cannot be null.");
    
    this.mongoose = mongoose;

    if(typeof model === "string") {
      this.model = mongoose.model(model);
    } else {
      this.model = model;
    }
  }
  
  public parse(entity): any {
    return entity && transformProps(entity, castToString, "_id");
  }

  public add(entity): any {
    return this.model.create(entity).then(this.parse);
  }
  
  public findOne(id, projection): any {
    return this.model.findById(id, projection).then(this.parse);
  }
  
  public findAll(projection): any {
    return this.model.find({}, projection).then(e => e.map(this.parse));
  }

  public get(id, projection): any {
    return this.findOne(id, projection).then((e: any) => this.parse(e) || this.add({ _id: id }));
  }
  
  public remove(id): any {
    return this.model.findByIdAndRemove(id).then(this.parse);
  }

  public async verify(id): Promise<boolean> {
    return (await this.model.findOne({ _id: id }).then((e) => { return e }) ? true : false);
  }

  public update(id, entity): any {
    return this.model.updateOne({ _id: id }, entity);
  }
}