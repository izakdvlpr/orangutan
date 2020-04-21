import mongoose from "mongoose";

import Wrapper from "../Wrapper";
import Repo from "./Repo";

import { Guild, User } from "./schemas/";

export default class MongoDB extends Wrapper {    
  public guilds: Repo;
  public users: Repo;   
  
  constructor(options = {}) {
    super(options);    
  }

  async start() {
    return mongoose.connect(process.env.MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    }).then((m) => {            
      this.guilds = new Repo(m, m.model('Guilds', Guild));
      this.users = new Repo(m, m.model('Users', User));                     
    });
  }    
}