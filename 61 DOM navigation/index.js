// navigating based on ID of objects inside the DOM.

// overrided 
const element = document.getElementById("fruits");
const firstChild = element.firstElementChild;
firstChild.style.backgroundColor = "yellow"


// overrider
const ulElements = document.querySelectorAll("ul");

ulElements.forEach(ulElements =>{
    const firstChild = ulElements.firstElementChild;
    firstChild.style.backgroundColor = "green"
})

//rided
const element1 = document.getElementById("vegetables");
const lastChild = element1.lastElementChild;
lastChild.style.backgroundColor = "blue"

// overrider
const ulElement = document.querySelectorAll("ul");
ulElement.forEach(ulElement =>{
    const lastChild = ulElement.lastElementChild;
    lastChild.style.backgroundColor = "red"
})


//example 2

const elm = document.getElementById("apple");
const nextSibling = elm.nextElementSibling;
nextSibling.style.backgroundColor = "orange";


const elm2 = document.getElementById("onion");
const preSibling = elm2.previousElementSibling;
preSibling.style.backgroundColor = "purple";

const elm3 = document.getElementById("cake");
const getParent = elm3.parentElement;
getParent.style.backgroundColor = "purple";

const ele = document.getElementById("fruits");
const children = element.children;
console.log(children);