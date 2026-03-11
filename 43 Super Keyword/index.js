

class Animal{

    constructor(name,age){
        this.name = name;
        this.age = age;
    }
    move(speed){
        console.log(`The speed of ${this.name} is ${speed} at the age of ${this.age} years old`);
    }
}

class Rabbit extends Animal{

    constructor(name, age, runSpeed){
        super(name,age);
        this.runSpeed = runSpeed;
    }
    run(){
    console.log(`The animal with the name ${this.name} can run`)
    super.move(this.runSpeed); 
         }
                           }

class Swan extends Animal{
    constructor(name,age,runSpeed){
        super(name,age)
        this.runSpeed = runSpeed;
    }
    swim(){
        console.log(`The animal with the name ${this.name} can swim`); 
        super.move(this.runSpeed);
    }
    }

const rab = new Rabbit(`BunnyTheKiller`,1,14);
rab.run();
const swan = new Swan(`Squeeny`,4,5);
swan.swim();