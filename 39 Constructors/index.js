// instead of making many objects like this....

// const person = {
//     firstName: "Spongebob",
//     lastName:"Squarepants",
//     age: 20,
//     isEmployed: true,
//     sayHello: function(){console.log(`Hello, I'm spongy bog`)},
// }
// const person2 = {
//     firstName: "Patrick",
//     lastName:"El camino",
//     age: 30,
//     isEmployed: false,
//     eat: () => console.log("I'm eating hotdogs"),
// }

// We use constructors like this...
function Car(name,model,year,colour){ //notice Car is in capital
    this.name = name,
    this.model = model,
    this.year = year,
    this.colour = colour
    // it doesn't have to have functions but it can
    this.drive = function(){console.log(`Your drive ${this.name}`)}
}

const car1 = new Car(`Mustang`,`Challenger`,2022,`Purple`);
const car2 = new Car(`Chevy`,`Cha`,20,`Pur`);

console.log(car1);
console.log(car2);
car1.drive();
car2.drive();
