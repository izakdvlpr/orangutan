import mongoose from "mongoose";
import { config } from "dotenv";

config();

import Wrapper from "../Wrapper";
import Repo from "./Repo";

import { ClientUtils, Command, Guild, User } from "./schemas";

export default class MongoDB extends Wrapper {    
  public guilds: Repo;
  public users: Repo;   
  public commands: Repo;   
  public clientUtils: Repo;   
  
  constructor(options = {}) {
    super(options);    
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