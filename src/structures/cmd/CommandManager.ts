import Client from "@client";

import os from "os";

export default class CommandManager {
  public client: Client;
  
  constructor(client: Client) {
    this.client = client;    
  }
  
  public getRamUsage(): string {
    const MemoryHeapUsed = (((process.memoryUsage().heapUsed) / 1024 / 1024).toFixed(2))
    const MemoryHeapTotal = ((os.totalmem() / 1024 / 1024).toFixed(2));
    
    return (`${(MemoryHeapUsed)}**MB** / ${(MemoryHeapTotal)}**MB**`)
  }
}