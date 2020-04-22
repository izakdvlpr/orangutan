export default class Wrapper {
  public options: any;
  
  constructor(options = {}) {    
    if(this.constructor == Wrapper) throw new Error('Abstract class');
    
    this.options = options;
  }
  
  public async start(url: string): Promise<void> {}
}