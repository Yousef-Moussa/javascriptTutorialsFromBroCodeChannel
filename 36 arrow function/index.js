const hello  = () => console.log(`Hello`);

hello(); 

//
const hello0  = (name) => console.log(`Hello ${name}`);

hello0(`bro`);

//
setTimeout(()=> console.log(`Hello`),3000); 


//
const numbers = [1,2,3,4,5,6];

const squares = numbers.map((element)=> Math.pow(element,2));

const oddNums = numbers.filter((element)=> element % 2 !== 0);

const total = numbers.reduce((accumulator, element) => accumulator + element)

console.log(squares);
console.log(oddNums);
console.log(total);


