

const fruits = [{name:"apple", color: "red", calories:90},
                {name:"banana",color:"Yellow",calories:150},
                {name:"DragonFruit", color:"Red",calories:60},
                {name:"Jelly",color:"Asshole",calories:150},
                {name:"Fat", color:"Loser",calories:60}];

fruits.push({name: "grapes", color: "purple", calories:82});
fruits.push({name: "hellfire", color: "damage", calories:0});

fruits.pop();

fruits.splice(1,2);

console.log(fruits[0].name);
console.log(fruits[3].name);


console.log(fruits);

console.log("//////////////////////////////");
// for each
fruits.forEach(fruit => console.log(fruit.name));


// map

const fruitNames = fruits.map(fruit => fruit.name);
console.log(fruitNames);

// filter

const yellowFruits = fruits.filter(fruit => fruit.color ==="red");
const lowCalFruits = fruits.filter(fruit => fruit.calories < 90);

console.log(yellowFruits);
console.log(lowCalFruits);


// reduce

const maxFruit = fruits.reduce((accumulator,element) => 
                        accumulator.calories<element.calories ?
                                     element : accumulator)

console.log(maxFruit);  

