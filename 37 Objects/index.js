//objects can have attributes and functions
const person = {
    firstName: "Spongebob",
    lastName:"Squarepants",
    age: 20,
    isEmployed: true,
    sayHello: function(){console.log(`Hello, I'm spongy bog`)},
}
const person2 = {
    firstName: "Patrick",
    lastName:"El camino",
    age: 30,
    isEmployed: false,
    eat: () => console.log("I'm eating hotdogs"),
}


console.log(person.age);
console.log(person2.age);
person.sayHello();
person2.eat();

