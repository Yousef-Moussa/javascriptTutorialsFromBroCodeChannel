// local vs global variables
// local variables are better for large programs while global is the opposite.

let x = 3;

function1();
function2();
function3();

function function1(){
    let x= 2;
    console.log(x); //local
}

function function2(){
    let x= 5;
    console.log(x); //local
}
function function3(){
    console.log(x); // global
}