 // key press isn't compatible with all web browsers

const myBox = document.getElementById("myBox");
const moveAmount = 10;
let x = 0;
let y = 0;

document.addEventListener("keydown", event =>{
    console.log(event.key);

    if(event.key.startsWith("Arrow")){

        event.preventDefault(); // prevents scrol wheeling

        switch(event.key){
            case "ArrowUp":
                y -= moveAmount;
                break;
            case "ArrowDown":
                y += moveAmount;
                break;
            case "ArrowLeft":
                x -= moveAmount;
                break;
            case "ArrowRight":
                x += moveAmount;
                break;
        }
    }
    myBox.style.top = `${y}px`;
    myBox.style.left = `${x}px`;
    
})

 document.addEventListener("keydown",event =>{
    myBox.textContent = "grudge";
    myBox.style.backgroundColor = "tomato"
    
 })

document.addEventListener("keyup",event =>{
    myBox.textContent = "smile";
    myBox.style.backgroundColor = "lightblue"
    
 })