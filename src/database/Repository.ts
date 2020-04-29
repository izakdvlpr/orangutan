export default class Repository {
  constructor() {
    if(this.constructor === Repository) throw new Error('Abstract class')
  }
    
  add(entity) { }
  findOne(id, projection) { }  
  findAll(projection) { }
  get(id, projection) { }  
  remove(id) { }
  verify(id) { }
  update(id, entity) {}
}