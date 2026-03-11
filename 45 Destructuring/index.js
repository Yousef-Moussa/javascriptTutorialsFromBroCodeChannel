// destructuring = extracting values from arrays and objects
                // then assign them to variables in a convienient way
                // [] for array {} for objects


// Example 1 - swap values
let a = 1;
let b = 2;

console.log(a);
console.log(b);

[a,b] = [b,a];

console.log(a);
console.log(b);


// Example 2 

const colors = ["white","black","Red","Yellow"];

[colors[0],colors[1]] = [colors[1],colors[0]];

console.log(colors);

// Example 3 - assign elements to variables

const colours = ["white","black","Red","Yellow","orange","velved"];

const [firstColor,secondColor,thirdColor,...extraColor] = colours;


console.log(firstColor);
console.log(secondColor);
console.log(thirdColor);
console.log(extraColor);

// Example 4 - Extract 

const person1 = {
    firstName: "Spongebob",
    lastName: "Squarepants",
    age: 30,
    job: "Fry Cook",
}

const person2 = {
    firstName: "Patrick",
    lastName: "Bold",
    age: 20,
    
}

// const {firstName, lastName, age, job="unemployed"} = person1;
const {firstName, lastName, age, job="unemployed"} = person2;
console.log(firstName,lastName, age,job);


// Example 5 - FUnctions

function displayPersona({initialName,subName,hisAge, hisJob="unemployed"}){ // notice how we use the {} for destructuring
    console.log(`name: ${initialName} ${subName}`);
    console.log(`age: ${hisAge}`);
    console.log(`job: ${hisJob}`);
}

const persona1 = {
    initialName: "Yousof",
    subName:"Ali",
    hisAge: 20,
    hisJob: "student",
}

const persona2 = {
    initialName: "Nosa",
    subName:"The First",
    hisAge: 5,

}

displayPersona(persona1);
displayPersona(persona2);
