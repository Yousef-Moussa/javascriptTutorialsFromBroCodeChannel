
const myButton = document.getElementById("myButton");
const myImg = document.getElementById("myImg");

// replace visibility with display, hidden with none 
// and visible with block for another way of 
// doing it but will make the button move 
// when clicked which is bad.
myButton.addEventListener("click", event => {

    if(myImg.style.visibility ==="hidden"){
        myImg.style.visibility = "visible"
    }
    else{
        myImg.style.visibility = "hidden";
        myButton.textContent = "Show";
    }
});

