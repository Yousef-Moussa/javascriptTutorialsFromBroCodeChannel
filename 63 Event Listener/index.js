const myBox = document.getElementById("myBox");

// myBox.addEventListener(event, callback);

// way 1
// function changeColor(event){
//     // console.log(event);
//     event.target.style.backgroundColor = "tomato";
//     event.target.textContent = "bruh";
// }
// myBox.addEventListener("click", changeColor);


// way 2 

// myBox.addEventListener("click", function(event){
//     // console.log(event);
//     event.target.style.backgroundColor = "tomato";
//     event.target.textContent = "bruh";
// });

// way 3 

myBox.addEventListener("click", event => {
    // console.log(event);
    event.target.style.backgroundColor = "tomato";
    event.target.textContent = "bruh";
});

myBox.addEventListener("mouseover", event => {
    // console.log(event);
    event.target.style.backgroundColor = "yellow";
    event.target.textContent = "Don't";
});

myBox.addEventListener("mouseout", event => {
    // console.log(event);
    event.target.style.backgroundColor = "lightgreen";
    event.target.textContent = "click me";
});