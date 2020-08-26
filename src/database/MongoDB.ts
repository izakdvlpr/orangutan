import mongoose, { Mongoose, Model, Document } from 'mongoose';

import { ClientUtils, Command, Guild, User } from './schemas';

export default class MongoDB {
  public mongoose: Mongoose;

  public users: Model<Document>;

  public guilds: Model<Document>;

  public commands: Model<Document>;

  public clientUtils: Model<Document>;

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
        this.users = m.model('users', User);
        this.guilds = m.model('guilds', Guild);
        this.commands = m.model('commands', Command);
        this.clientUtils = m.model('clientUtils', ClientUtils);
      });
  }
}
