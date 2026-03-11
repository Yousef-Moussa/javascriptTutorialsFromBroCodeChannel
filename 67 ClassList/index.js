// you can use nodelist instead of get element by ID 
// to iterate through buttons using foreaach method

const myButton =  document.getElementById("myButton");

myButton.classList.add("enabled"); //// linked to style.css


// replace when clicked
myButton.addEventListener("click",event=>{
    

    if(event.target.classList.contains("disabled")){
        myButton.textContent += "(*/ω＼*)";
    }
    else{
        event.target.classList.replace("enabled","disabled");
    }
})



// myButton.classList.add("hover");


//// way 1
// myButton.addEventListener("mouseover", event =>{
//         event.target.classList.add("hover")
//     });

// myButton.addEventListener("mouseout", event=>{
//     event.target.classList.remove("hover")
// })    

// way 2
myButton.addEventListener("mouseover", event =>{
        event.target.classList.toggle("hover")
    });

myButton.addEventListener("mouseout", event=>{
    event.target.classList.toggle("hover")
})  


