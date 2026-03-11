
const myInput = document.getElementById(`myInput`);
const mySubmit = document.getElementById(`mySubmit`);
const resultElement = document.getElementById(`resultElement`);


let time; // try changing these numbers
let time12; // try changing these numbers

mySubmit.onclick = function(){

 time = myInput.value;
 time12 = time;
 time = Number(time);

    if(time>5){ // or if(school == true)

        console.log('School time, no video games');
        if(time==9){
            console.log('Time for BroCode class');
            resultElement.textContent = `BroCode time`;

        }
        else if(time12){
            console.log(`Time for lunch time`);
            resultElement.textContent = `lunch time`;
        }
        else{

            console.log(` if it is the morning go to school kid, if the time is beyond 3 go to house kid. KID`);
        }

            }
    else{

        console.log('No more school time, play as much video games as possible');

    }
}





