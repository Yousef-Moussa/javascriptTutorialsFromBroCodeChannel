// EXAMPLE 1

// STEP 1 CREATE ELEMENT

const newH1 = document.createElement("h1");

// STEP 2 ADD attributes/properties

newH1.textContent = "I like pizza!";
newH1.id = "myH1";
newH1.style.color = "tomato"
newH1.style.textAlign = "center";

// step 3 Append elemnt to DOM

// document.body.append(newH1);
// document.body.prepend(newH1);

// document.getElementById("box1").append(newH1);

// const box2 = document.getElementById("box2");
// document.body.insertBefore(newH1,box2)

const boxes = document.querySelectorAll(".box");
document.body.insertBefore(newH1,boxes[4]);

// remove HTML element

// document.body.removeChild(newH1);

// DO LIST EXAMPLE