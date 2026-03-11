
const numbers = [1,2,3,4,5];

const squares = numbers.map(square); 
// map is same like the forEach but stores instead of changing the original array.

console.log(squares);


function square(element){
    return Math.pow(element,2);
}




//date changing

const dates = ['2024-5-1','2025-4-7','2026-9-42'];
const formatedDates = dates.map(formatDates);

console.log(formatedDates);

function formatDates(element){
    const parts = element.split('-');
    return `${parts[1]}/${parts[2]}/${parts[0]}`;

}