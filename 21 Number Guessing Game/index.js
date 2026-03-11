const minimum = 500

const max = 1000

const answer = Math.floor(Math.random()*( max-minimum+1))+minimum 
// floor is to round down.
// // random to get random number from 0 to 1
// // max and min is range 
// // minimum addition makes sure it never goes lower than the minimum

console.log(answer);

let attempts = 0;
let guess;
let running = true;

while(running){
    guess = window.prompt(`Guess a number between ${max} - ${minimum}`);
    guess = Number(guess);

    if(isNaN(guess)){
        window.alert(`Please enter a valid number`);

    }
    else if(guess>max || guess<minimum){
        window.alert('Enter a valid number')
    }
    else{
        attempts++;
        if(guess<answer){
            window.alert(`Too low, try again`)
        }
        else if(guess>answer){
            window.alert(`Too high, try  again`)
        }
        else{
            window.alert(`correct, the right number was ${answer} it took you ${attempts} attempt(s)`)
            running = false;
        }
    }

    console.log(typeof guess, guess);
    
}