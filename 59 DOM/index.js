//DOM is the directory structure of the html-> head and body -> h1 etc


document.title = "My website"

document.body.style.backgroundColor = "black";

document.body.style.color = "white";

const username = "Bro Code";

const welcomeMsg = document.getElementById("msg");

welcomeMsg.textContent +=username === "" ? "Guest" : username;

console.log(document);
console.dir(document);



