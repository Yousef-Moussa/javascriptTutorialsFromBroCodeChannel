
// example 1
function sayHello(){
    window.alert("hello");
}

setTimeout(sayHello,3000);

// example 2

setTimeout(function(){window.alert("beaned")},5000)




// example 3

setTimeout(()=>{window.alert("beaned2")},7000)

// example 4

const clear = setTimeout(()=>{window.alert("beaned6")},10000)

clearTimeout(clear);

// example 5 - related to HTML

let timeoutID;

function startTimer(){
    timeoutID = setTimeout(()=>window.alert("Hello"),3000)
    console.log("STARTED");
    
}

function clearTimer(){
    clearTimeout(timeoutID);
    console.log("CleareD");
}