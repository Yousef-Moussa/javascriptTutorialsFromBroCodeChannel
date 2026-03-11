// sorts in lexographical order, meaning "111aaaa!!!!" type of order

// example 1
let fruits = ["apple","orange","coconut","pinapple"];

fruits.sort();

console.log(fruits);

// example 2
let numbers = [1,2,10,8,90,7,5,4,1,3];

numbers.sort();
console.log(numbers);
numbers.sort((a,b) => (a-b)); // if negative it does ?
console.log(numbers);

// example 3
const people = [{name:"bob",age:60},
               {name: "bob the first",age: 90},
               {name:"bob the last", age:20}];
               
               
people.sort((a,b) => (a.age-b.age));

console.log(people);

// example 4 - LocalCompare

const people2 = [{name:"bob",age:60},
               {name: "bob the first",age: 90},
               {name:"bob the last", age:20}];
               
               
people2.sort((a,b) => (a.name.localeCompare(b.name))); // sorts by lexographical strings order

console.log(people2);
