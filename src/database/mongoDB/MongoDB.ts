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

  public async start(url: string): Promise<void> {
    return mongoose.connect(url, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    }).then((m) => {            
      this.guilds = new Repo(m, m.model('Guilds', Guild));
      this.users = new Repo(m, m.model('Users', User));                     
    });
  }    
}