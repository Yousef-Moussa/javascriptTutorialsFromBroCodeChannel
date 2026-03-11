//static keyward used to define properties and methods to a class 
// rather than the objects created from that class
//  no need to instantiate new classes.


//In summary: the class owns everything static not the objects.


//
class MathUtil{ 
    static PI = 3.14159; // static property/variable
    static getDiameter(radius){ //static method
        return radius*2;
    }
    static getCircumference(radius){ // static method
        return 2 * this.PI * radius;
    }
    static getArea(radius){ // static method
        return this.PI *radius * radius;
    }
}
console.log(MathUtil.PI);
console.log(MathUtil.getDiameter(10));
console.log(MathUtil.getCircumference(10));
console.log(MathUtil.getArea(10));


//
class User{
    static userCount = 0;
    
    constructor(username){
        this.username = username;
        User.userCount++;

    }
    static getUserCount(){
        console.log(`UserCount: ${User.userCount}`);

    }
    sayHello(){
        console.log(`Hello, my username is ${this.username}`);
    }
    
}
const user1 = new User(`Spongebob`);
const user2 = new User(`Mandy`);
const user3 = new User(`Sandy`);

console.log(user1.username);
console.log(user2.username);
console.log(user3.username);
user1.sayHello();
user2.sayHello();
user3.sayHello();
console.log(user1.userCount); // undefined cause can't access static variables in an object cause it belongs to the class not the object
console.log(User.userCount); // have to call the class not the object
User.getUserCount();