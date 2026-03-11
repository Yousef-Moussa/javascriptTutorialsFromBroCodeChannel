// reducing an array to a single value using a function

//
const prices = [5,10,10,25,15,20];

const total = prices.reduce(sum);

console.log(`${total.toFixed(2)}`);

function sum(accumulator, element){
    return accumulator + element;
}

//
const grades = [75,5,45,78,52,47];

const maximum = grades.reduce(getMax);

console.log(maximum)

function getMax(accumulator, element){
    return Math.max(accumulator,element);
}