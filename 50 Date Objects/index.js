// objects containing date and time

const date = new Date(2024,0,1,2,3,4); // date formating

console.log(date);

const date2 = new Date("2024-01-02T12:00:00Z"); // date formating // Z means region

console.log(date2);

const date3 = new Date(0);
const date4 = new Date(17000000000000); // Good for Timer

console.log(date3);
console.log(date4);



const date5 = new Date();

const year = date5.getFullYear();
const month = date5.getMonth();
const day = date5.getDate();
const hour = date5.getHours();
const minutes = date5.getMinutes();
const seconds = date5.getSeconds();
const dayOfWeek = date5.getDay();

console.log(year);
console.log(month);
console.log(day);
console.log(hour);
console.log(minutes);
console.log(seconds);
console.log(dayOfWeek);


const date6 = new Date();
date6.setFullYear(2024);
date6.setMonth(0);
date6.setDate(1); // monday? 
// can  also set minutes, hours, seconds
console.log(date6)


// comparing dates

const date7 = new Date("2023-12-1");

const date8 = new Date();

if (date8>date7){
    console.log("Happy days")
}