import mongoose from "mongoose";

import { Guild, User } from "./schemas/";

interface MongooseModel {
  model: (
    arg0: string,
    arg1: any
  ) => any;
};

export default class MongoDB {  
  public guilds: any;
  public users: any;
  public url: string;
  
  constructor(url: string) {
    this.url = url;
  }

  async startConnection() {
    return mongoose.connect(this.url, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    }).then((m: MongooseModel) => {      
      this.guilds = m.model('Guilds', Guild); 
      this.users = m.model('Users', User);
    });
  }
}