export default class Repository {
  constructor() {
    if(this.constructor === Repository) throw new Error('Abstract class')
  }
  
  parse(entity: any) { }
  add(entity: any) { }
  findOne(id: any, projection: any) { }  
  findAll(projection: any) { }
  get(id: any, projection: any) { }  
  remove(id: any) { }
  verify(id: any) { }
  update(id: any, entity: any) {}
}