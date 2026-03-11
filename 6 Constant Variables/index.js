// const is a variable thhat can't be changed dawg.

const PI = 3.1654787; // PI is capital in letter because it is a number not a string?.
let radius;
let circumferance;

radius = window.prompt(`Enter your radius`);

circumferance= 2*PI*radius;




console.log(circumferance);


// PI = 10; // THIS WILL GIVE ERROR AS YOU CANNOT REASSIGN ANYTHING TO A CONSTANT FOR SAFETY

document.getElementById('mySubmit').onclick = function(){


        radius = document.getElementById(`myText`).value;
        radius = Number(radius);
        

        circumferance= 2*PI*radius;
        console.log(circumferance);
        document.getElementById('myH3').textContent = circumferance +`cm`;
}