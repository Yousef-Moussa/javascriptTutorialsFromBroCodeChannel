// inheritence  properties and methods are shared from:
// parent class -> child class

// inheritence is to save time and lines of codes 
// through common class among saparate classes.


class Animal{
    alive = true;

    eat(){
        console.log(`This ${this.name} is eating`);
    }
    sleep(){
        console.log(`This ${this.name} is sleeping`);
    }
}


class Rabbit extends Animal{
    name = 'Rabbit';
dig(){
        console.log(`This ${this.name} is digging`);
    }
}
class Fish extends Animal{
    name = 'fish';

}

class Hawk extends Animal{
    name = 'Hawk';
}

const rabbit = new Rabbit();
const fish = new Fish();
const hawk = new Hawk();

rabbit.alive = false; // using it
console.log(rabbit.alive); // calling a variable using inheritence
rabbit.eat();
rabbit.sleep();
rabbit.dig();
