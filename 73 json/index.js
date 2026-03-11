// json is used to exchange data between a server and a web application

 //   JSON.stringify() function converts JS object to a JSON stringify
// Json.parse() converts a json string to a JS object



// stringifying
const names = ["Spongebob", "Patrick", "Squidward", "Sandy"];

const person = {
    "name":"Spongebob",
    "age":30,
    "isEmployed": true,
    "hobbies": ["Jellyfishing","Karate","Cooking"]
}

const people = [{

    "name":"Spongebob",
    "age":30,
    "isEmployed": true
},
{
    "name":"Patrick",
    "age":34,
    "isEmployed": false
},
{
    "name":"Squidward",
    "age":38,
    "isEmployed": true
},
{
    "name":"Sandy",
    "age":39,
    "isEmployed": false
}

]

const jsonString = JSON.stringify(names);
const jsonString2 = JSON.stringify(person);
const jsonString3 = JSON.stringify(people);



console.log(names);
console.log(person);
console.log(people);
console.log(jsonString);
console.log(jsonString2);
console.log(jsonString3);


console.log(`===========================================================================`);

// parsing
const jsonNames = `["Spongebob", "Patrick", "Squidward", "Sandy"]`;

const jsonPerson = `{
    "name":"Spongebob",
    "age":30,
    "isEmployed": true,
    "hobbies": ["Jellyfishing","Karate","Cooking"]
}`

const jsonPeople = `[{

    "name":"Spongebob",
    "age":30,
    "isEmployed": true
},
{
    "name":"Patrick",
    "age":34,
    "isEmployed": false
},
{
    "name":"Squidward",
    "age":38,
    "isEmployed": true
},
{
    "name":"Sandy",
    "age":39,
    "isEmployed": false
}

]`

const parseData = JSON.parse(jsonNames);

console.log(parseData);

console.log(`===========================================================================`);

// fetching

fetch("people.json")
    .then(response => response.json())
    .then(values => values.forEach(value => console.log(value.name)) )
    .catch(error => console.error(error)
    )


