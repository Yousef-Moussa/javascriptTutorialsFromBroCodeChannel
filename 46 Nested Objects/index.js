// objects inside other objects


// example 1
const person = {
    name: "Spongebob",
    age: 24,
    address:  {
        street: "154 conuty street",
        city: " underwaters"
    }
}

console.log(person.name);
console.log(person.address);
console.log(person.address.city);

for(const property in person.address){
    console.log(person.address[property]);
}




// example 2
class Human{

    constructor(name,age,...address){
        this.name = name;
        this.age = age;
        this.address = new Address(...address);
    }
}

class Address{
    constructor(street,city,country){
        this.street = street;
        this.city = city;
        this.country = country;
    }
}


const human1 = new Human("Spongebob",27,"25 sea",
                          "HumTown","UnderTheSea");
console.log(human1.address);