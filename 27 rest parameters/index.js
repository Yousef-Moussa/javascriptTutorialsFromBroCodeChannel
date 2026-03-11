// rest operators are the opposite of the spread operators
// they bundle items out of an array while spread 
// operator splits items into an array 

function sum(...numbers){

    let result = 0;
    for(let number of numbers){
        result+=number;
    }
    return result;
}
console.log(sum(1,2,5,4,8));


//
function bundle(...strings){
    return strings.join(" ");
}

const fullname = bundle("Mr","Sponge","Sqaure","Pants");

console.log(fullname);
