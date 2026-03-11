// call backs are used to prevent the compiler from
//  skipping a line that takes a long time

//instead of doing
// hello();
// Salam();


// function hello(){
//     setTimeout(function (){
//         console.log(`Hello`);
//     },3000);
// }

// function Salam(){
//     console.log(`Salam`);
// }



// we do (for some reason it doesn't work properly)
// hello(leave);


// function hello(callback){
//     setTimeout(function (){
//         console.log(`Hello`);
//     },3000);
//     callback();
// }

// function leave(){
//     console.log(`leave`);
// }

// function Salam(){
//     console.log(`Salam`);
// }

// proper example
sum(displayPage,1,2);

function sum(callback,x,y){
    let result = x + y;
    callback(result);
}

function displayConsole(result){
    console.log(result);
}
function displayPage(result){
    document.getElementById("myH1").textContent = result;
}