//
let numbers = [1,2,3,4,5]
let maximum = Math.max(...numbers);
let minimum = Math.min(...numbers);

console.log(minimum);
console.log(maximum);

//
let username = 'Yousef Ali';

let letters = [...username].join('-');
console.log(letters);



// 
let fruits = ['apple', 'orange','banana'];
let vegetables = ['cabbage','clery','potatoes']; 
let newfruits = [...fruits,...vegetables,'eggs','milk']; // way of copying an array
console.log(newfruits);