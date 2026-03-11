let fruits = ['banana','apple','jackfruit']

fruits[1] = ['coconut'];

fruits.push('meh');
fruits.pop(); // removes
fruits.unshift(`mango`);
fruits.shift(); // removes



console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits[3]);
console.log(fruits[4]);
// OR
for(let fruit of fruits){
    console.log(fruit);
}

let numOfFruits = fruits.length
let index = fruits.indexOf("apple");
console.log(numOfFruits);
console.log(index);
fruits.sort();
fruits.sort().reverse();

 