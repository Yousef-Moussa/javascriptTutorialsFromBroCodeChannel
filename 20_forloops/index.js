//1
let bananas = '';
for (let i = 0; i < 5; i++) {
    bananas += 'I love bananas\n';
}
console.log(bananas);

//2 skipping 13

for(let i = 0; i<20 ; i++){

    if(i==13){
        continue
    }
    else{
        console.log(i)
    }
}

