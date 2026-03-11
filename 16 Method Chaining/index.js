
// without METHODS.
let username = window.prompt('Enter your username: ');

username = username.trim();
let holdFirstLetter = username.charAt(0); // to get the first letter
holdFirstLetter= holdFirstLetter.toUpperCase(); // to make it upper case

console.log(username);

let extraChars = username.slice(1); // to slice every letter
extraChars = extraChars.toLowerCase(); // to make every letter lower case, somehow.
username = holdFirstLetter + extraChars; // to combine the first letter with the rest.

console.log(username);

// WITH METHODS 
// same like game combos, except with programming.

let username1 = window.prompt('Enter your username: ');
 username1 = username1.trim().charAt(0).toUpperCase() + username1.slice(1).toLowerCase()
 console.log(username1);