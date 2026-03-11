// reference inside the HTML is done by element selectors


// example 1
const myHeading = document.getElementById("myHeading");
myHeading.style.backgroundColor = "yellow";
myHeading.style.textAlign = "center";

console.log(myHeading);

// example 2
const fruits = document.getElementsByClassName("fruits");
console.log(fruits);

fruits[0].style.backgroundColor = "yellow";
fruits[1].style.backgroundColor = "orange";

for(let fruit of fruits)(
    fruit.style.color = "green"
)

Array.from(fruits).forEach(fruit => fruit.style.fontSize = "50px");


// example 3 

const h4elements = document.getElementsByTagName("h4");
const liElements = document.getElementsByTagName("li");
console.log(h4elements)

h4elements[1].style.backgroundColor = "red"

for(let h4elemet of h4elements){
    h4elemet.style.backgroundColor = "purple"
}

for( let li of liElements){
    li.style.backgroundColor = "lightgreen"
}

Array.from(liElements).forEach(li =>{
    li.style.fontSize="10px";
})


// example 4 - first selection or NUll

const element = document.querySelector(".fruits"); // can be H4 aka tag names
element.style.backgroundColor = "lightblue"


// example 5 - NODELIST

const bruh = document.querySelectorAll("ol");
bruh[0].style.backgroundColor = "blue";