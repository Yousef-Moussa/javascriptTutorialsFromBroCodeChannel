// string methods to manipulate strings


let userName = ' FatLoser    Domain   ';

console.log(userName.trim());
console.log(userName.charAt(0));
console.log(userName.indexOf(`o`));
console.log(userName.length);
console.log(userName.trim(1));
console.log(userName.toUpperCase());
console.log(userName.toLowerCase());
console.log(userName.repeat(5)); // number is for how many times you want to repeat
let result = userName.startsWith(` `)
let result2 = userName.endsWith(` `)
let result3 = userName.includes(`D`)
console.log(result);
console.log(result2);
console.log(result3);

if (result){
    console.log(`eh`);
    
}
else{
    console.log(`oh`);
}


let phoneNumber = '444-555-999';

phoneNumber = phoneNumber.replaceAll('-','/');

console.log(phoneNumber);

let padded = '444-555-999';

padded = padded.padStart(15,`+965`);

console.log(padded);

let paddod = '444-555-999';

paddod = paddod.padEnd(15,`+965`);

console.log(paddod);