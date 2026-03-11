// synchronous is line by line execution

//Asynchronous allows multiple operations to be done concurrently even if one fails
// used  in I/O operations, network, requests, fetching data
// handleed with callback, promises, Async/Await


// Asynchronous
setTimeout(() => (console.log("Task 1"),3000));


console.log("Task 2");
console.log("Task 3");
console.log("Task 4");

// Handling Asynchronous

function func1(callback){
    setTimeout(()=> {console.log("Task 1"); callback()},3000)
}

function func2(){
    console.log("Task 2");
    console.log("Task 3");
    console.log("Task 4");
}

func1(func2);

