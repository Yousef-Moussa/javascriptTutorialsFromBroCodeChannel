// instead of using constructors and objects we use class, 
// which is more robust and helpful in encapsulation 
// and other things.

class Product{
    constructor(name,price){
        this.name = name;
        this.price = price
    }
    displayProduct(){ // no need to write function displayProduct
        console.log(`Product: ${this.name}`);
        console.log(`Price: $${this.price.toFixed(2)} `)
    }
    calculateTotal(salesTax){
        return (this.price + this.price*salesTax);
    }
}

const product1 = new Product(`Potato`,44.4);
const product2 = new Product(`Pants`,4.4);
product1.displayProduct();
product2.displayProduct();

const total = product1.calculateTotal(0.05);
console.log(total);