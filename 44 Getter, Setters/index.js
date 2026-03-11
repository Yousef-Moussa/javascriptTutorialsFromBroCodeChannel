// setters is to set a variable type or field(readablity)
//  and getters is to get the output of the already set variables (writablity)

// they can be used to validate and modify valuees when reading/writing.

class Person{

    constructor(firstName, lastName, age){
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
    }

    set firstName(newFirstName){
        if(typeof newFirstName === "string" && newFirstName.length > 0){
            this._firstName = newFirstName; // _ means private variable
        }
        else{
            console.error("First name must be a non-empty string");
        }
    }

    set lastName(newLastName){
        if(typeof newLastName === "string" && newLastName.length > 0){
            this._lastName = newLastName; // _ means private variable
        }
        else{
            console.error("last name must be a non-empty string");
        }
    }

    set age(newAge){
        if(typeof newAge ==="number" && newAge >=0){
            this._age = newAge;
        }
        else{
            console.error("Age must be an non-empty integer")
        }
    }

    get firstName(){
        return this._firstName;
    }
    get lastName(){
        return this._lastName;
    }
    get age(){
        return this._age;
    }
}

const person2 = new Person("Spongepop","pooped his pants",5);

console.log(person2.firstName);
console.log(person2.lastName);
console.log(person2.age);


//error
const person = new Person(44,68,"Pizza");

console.log(person.firstName);
console.log(person.lastName);
console.log(person.age);


