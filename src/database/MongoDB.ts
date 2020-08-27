import mongoose, { Mongoose } from 'mongoose';

import Repository from './Repository';
import { ClientUtils, Command, Guild, User } from './schemas';
import {} from './schemas/types';

export default class MongoDB {
  public mongoose: Mongoose;

  public users: Repository;

  public guilds: Repository;

  public commands: Repository;

  public clientUtils: Repository;

  constructor() {
    this.mongoose = mongoose;
  }

  public async start(): Promise<void> {
    return mongoose
      .connect(process.env.MONGO_URL, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      })
      .then(m => {
        this.users = new Repository(m, m.model('users', User));
        this.guilds = new Repository(m, m.model('guilds', Guild));
        this.commands = new Repository(m, m.model('commands', Command));
        this.clientUtils = new Repository(
          m,
          m.model('clientUtils', ClientUtils),
        );
      });
  }
}
