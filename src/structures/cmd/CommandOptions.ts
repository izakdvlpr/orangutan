export default interface CommandOptions {
  name: string;
  aliases: string[];
  category: string;
  usage: {
    txt: string,
    need: string,
  };
  requirements: {
    devOnly: boolean,
    guildOnly: boolean,
  };
  permissions: {
    client: string[],
    user: string[],
  };
}