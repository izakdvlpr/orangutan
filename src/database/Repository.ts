export default class Repository {
  constructor() {
    if(this.constructor === Repository) throw new Error('Abstract class')
  }
    
  public add(entity) { }
  public findOne(id, projection) { }  
  public findAll() { }
  public get(id, projection) { }  
  public remove(id) { }
  public verify(id) { }
  public update(id, entity) {}
}