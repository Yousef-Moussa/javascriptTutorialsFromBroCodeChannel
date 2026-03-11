
const name = `YoYo Mohamed`;

firstName = name.slice(0,4);
lastname = name.slice(5);
lastCHar = name.slice(-1);

console.log(firstName);
console.log(lastname);
console.log(lastCHar);


// more dynamic

let splitter = name.slice(0, name.indexOf(` `) );
let lastSplit = name.slice(name.indexOf(` `) +1 );
console.log(splitter);
console.log(lastSplit);