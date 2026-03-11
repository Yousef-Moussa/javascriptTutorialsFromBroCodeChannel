function eidMubarak(money,age){
    console.log(`I love money`);
    console.log(`Free palastine ${age}`);
    console.log(`I love money ${money}`);
    console.log(`I love money`);
}

eidMubarak('MyGuy', 100);


function add(x,y){
   result = x + y;
   return result
}
console.log(add(5,10));

function subtract(x,y){
   return x-y;
}
console.log(subtract(5,10));

function multiply(x,y){
   return x*y;
}
console.log(multiply(5,10));

function divide(x,y){
   return x/y;
}
console.log(divide(5,10));

function isEven(number){

    if(number%2 === 0){
        return true;
    }
    else{
        return false;
    }
}
console.log(isEven(6));

function isEvenShort(number){

    return number%2 === 0 ? true : false 
    // ? is the ternary operator works like an if
}
console.log(isEvenShort(7));

function isValidEmail(email){

    if(email.includes('@')){
        return true;
    }
    else{
        return false;
    }
}

console.log(isValidEmail('hi@gmail.com'))

