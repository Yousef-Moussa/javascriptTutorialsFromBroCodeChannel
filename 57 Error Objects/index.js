


// example 1
try{
console.log(x);
// Network Errors
// Promise Rejection
// Security Errors
}

catch(error)
{

    console.log(error);

}
finally{
    // close files
    // close connections 
    // release resources

    console.log("This always executes unless it has error");
}

console.log("You have reached the end");

// example 2

try{
const dividend = Number(window.prompt("enter a dividened: "));
const divisor = Number(window.prompt("enter a divisor: "));

const result = dividend /divisor;
console.log(result);

    if(divisor == 0){
        throw new Error("You can't divide by zero!");
    }
    if(isNaN(dividend)|| isNaN(divisor)){
        throw new Error("Values must be a number");
    }
}

catch(e){
    console.error(e);
}


console.log("end");

