let listString = "";
let list = [];


function loadFromString(){
  list = listString.split(" ");
  console.log("People List:");
  console.log(list);
  console.log("-----------------");
}

loadFromString();




class user{
  constructor(name){
    this.name = name;
  }
  setName(name){
    this.name = name;
  }
}