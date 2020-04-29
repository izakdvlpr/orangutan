import Repository from "../Repository";

import { Mongoose, Model, Document } from "mongoose";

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

  public add(entity) {
    return this.model.create(entity);
  }
  
  public findOne(id, projection) {
    return this.model.findById(id, projection);
  }
  
  public findAll(projection) {
    return this.model.find({}, projection);
  }

  public get(id, projection) {    
    return this.findOne(id, projection).then((e) => e || this.add({ _id: id }));
  }  
  
  public remove(id) {
    return this.model.findOneAndDelete({ _id: id });
  }
  
  public async verify(id) {
    return (await this.model.findOne({ _id: id }).then((e) => { return e }) ? true : false);
  }
  
  public update(id, entity) {
    return this.model.updateOne({ _id: id }, entity);
  }
}