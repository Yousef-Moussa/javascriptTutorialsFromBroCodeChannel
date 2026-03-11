let numbers = [1,2,3,4,5,6,7];
let evenNums = numbers.filter(isEven);

console.log(evenNums);


function isEven(element){
    // if(element%2 == 0){
    //     return true;
    // }
    // else{
    //     return false;
    // }
    return element % 2 === 0; // takes the valid
}