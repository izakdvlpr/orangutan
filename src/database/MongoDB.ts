import mongoose, { Mongoose, Document } from "mongoose";
import { config } from "dotenv";

config();

import DBWrapper from "./DBWrapper";
import Repo from "./Repo";

import { ClientUtils, Command, Guild, User } from "./schemas";

export default class MongoDB extends DBWrapper {      
  public mongoose: Mongoose;
  public guilds: Repo;
  public users: Repo;   
  public commands: Repo;   
  public clientUtils: Repo;    
  
  constructor(options = {}) {
    super(options);
    
    this.mongoose = mongoose;
  }

  public async start(): Promise<void> {    
    return mongoose.connect(process.env.MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    }).then((m) => {             
      this.users = new Repo(m, m.model("Users", User));                     
      this.guilds = new Repo(m, m.model("Guilds", Guild));
      this.commands = new Repo(m, m.model("Commands", Command));
      this.clientUtils = new Repo(m, m.model("ClientUtils", ClientUtils));
    });
  }    
}