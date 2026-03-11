//Fisher Yates Algorithm

const cards = ["A",2,5,7,1,2,3,5,7,"J","K","Q"];

shuffle(cards);


console.log(cards);

function shuffle(array){
    for(let i = array.length - 1; i>0; i--){
        const random = Math.floor(Math.random()*(i+1));
        [array[i],array[random]] = [array[random],array[i]];
    }
}

