
let min = 50;
let max = 100;


let randomNum = Math.floor(Math.random() *100)+1; //+1 to make the 0 vanish as an output.


let randomNums = Math.floor(Math.random() *(max -min)) + min; //output is between the minimum and the maximum.

console.log(randomNum);
console.log(randomNums);




// random number generator

const myButton = document.getElementById('myButton');
const label1 = document.getElementById('label1');
const label2 = document.getElementById('label2');
const label3 = document.getElementById('label3');

const MIN = 1;
const MAX = 6; // 1-6 dice
let randomNumber;
let randomNumber2;
let randomNumber3;

myButton.onclick = function(){

   randomNumber = Math.floor(Math.random()*MAX)+1;
   randomNumber2 = Math.floor(Math.random()*MAX)+1;
   randomNumber3 = Math.floor(Math.random()*MAX)+1;
   label1.textContent = randomNumber;
   label2.textContent = randomNumber2;
   label3.textContent = randomNumber3;
}


