// function inside function


// example 1
function outer(){
    let message = "Hello";
    function inner(){
        console.log(message);
        
    }

    inner();
}

outer();


// example 2 - holding the inner function state
function createCounter(){
    let count = 0;
    function increment(){
        count++;
        console.log(`count increased to ${count}`);

    }
    function getCount(){
        return count;
    }
    return {increment,getCount};
}

const counter = createCounter();

counter.increment();
counter.increment();
counter.increment();
counter.increment();

console.log(`The current count is ${counter.getCount()}`)


// example 3 - encapsulating using closures for safety

function createGame(){
    let score = 0;
    function increaseScore(points){
        score +=points;
        console.log(`+${points}pts`);
    }
    function decreaseScore(points){
        score -=points;
        console.log(`-${points}pts`);
    }
    function getScore(){
        return score;
    }
    return {increaseScore,decreaseScore,getScore}// returning references
}

const game = createGame();
 

game.increaseScore(5);
game.decreaseScore(1);
console.log(game.getScore());