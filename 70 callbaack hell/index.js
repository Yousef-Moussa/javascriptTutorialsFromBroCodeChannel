// call back hell is nested callbacks 
// tell the point it is hard to read and 
// can be avoided by using async/await, 
// which is discussed in later tutorials

// to handle asynchronous functions, 
// aka to not let the
//  "all task complete" message output first


function task1(callback){
    setTimeout(()=>{
        console.log("Task 1 complete");
        callback();
    },2000) 
}

function task2(callback){
    setTimeout(()=>{
        console.log("Task 2 complete");
        callback();
    },1000)
}

function task3(callback){
    setTimeout(()=>{
        console.log("Task 3 complete");
        callback();
    },3000)
}

function task4(callback){
    setTimeout(()=>{
        console.log("Task 4 complete");
        callback();
    },1500)
}

task1(()=>{
    task2(()=>{
        task3(()=>{
            task4(()=>{
                console.log("All tasks complete");
            })
        })
    });
});


// this is asynchronous problem.
// task1();
// task2();
// task3();
// task4();
// console.log("all task complete");