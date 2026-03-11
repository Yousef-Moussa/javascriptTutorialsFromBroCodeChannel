// this is used to define THIS object it is inside.

const person = {
    name: "Spongebob",
    favFood: "Hamburger",
    sayHello: function (){console.log(`Hi I'm ${this.name}`)}

}
const person2 = {
    name: "Patrick",
    favFood: "Pizza",
    sayHello: function (){console.log(`Hi I'm ${this.name}`)}

}


person.sayHello();
person2.sayHello();