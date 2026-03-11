
// normal function declaration
const numbers = [1,5,4,8,3,2,4,7,8];
const squares = numbers.map(square);


console.log(squares);

function square(element){
    return Math.pow(element,2);
}


// function expression - doesn't have function name
const numbers1 = [1,5,4,8,3,2,4,7,8];
const squares1 = numbers1.map(function(element){
    return Math.pow(element,2);
});


console.log(squares);

//
const hello = function(){ 
    console.log(`hello`);
}

console.log(hello);

setTimeout(function(){  // TIMEOUT METHOD
    console.log(`salamanca`);
},3000)



