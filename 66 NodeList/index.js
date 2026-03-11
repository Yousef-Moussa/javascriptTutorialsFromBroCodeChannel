// node list is similar to arrays but 
// won't updated and can be made using query selecter all


let buttons = document.querySelectorAll(".myButtons"); // let isntead of const to reassign buttons

console.log(buttons);


const newButton = document.createElement("button");
newButton.textContent = "Button 5"; // isn't added to the nodelist
newButton.classList = "myButtons";
document.body.appendChild(newButton)

buttons = document.querySelectorAll(".myButtons"); // recreating the nodelist

console.log(buttons);


// // for removing buttons of a nodelist while updating the node list
// buttons.forEach(button=>{
//     button.addEventListener("click", event =>{
//         event.target.remove();
//         buttons = document.querySelectorAll(".myButtons"); // to empty the list
//         console.log(buttons);
//     })
// })




buttons.forEach(button =>{
    button.addEventListener("mouseover",event =>{
        event.target.style.backgroundColor = "hsl(181, 50%, 37%)"
    });
})

buttons.forEach(button =>{
    button.addEventListener("mouseout",event =>{
        event.target.style.backgroundColor = "green"
    });
})


buttons.forEach(button=>{
    button.addEventListener("click", event =>{
        event.target.style.backgroundColor = "tomato";
    });
})

buttons.forEach(button =>{
    button.style.backgroundColor = "green";
    button.textContent +="😊";  
})
