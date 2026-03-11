let numbers = [1,2,3,4,5];
numbers.forEach(triple);
numbers.forEach(double);
numbers.forEach(square);
numbers.forEach(display); // callback

function double(element,index,array){
    array[index] = element *2;

}

function triple(element,index,array){
    array[index] = element *3;
}

function square(element,index,array){
    array[index] = Math.pow(element,2);
}

function display(element){
    console.log(element);;
    
}

let fruits = ['banana', 'apples','orange', 'dragonfruit'];

fruits.forEach(capitalize);
fruits.forEach(displays);

function capitalize(element,index,array){
    array[index] = element.charAt(0).toUpperCase() + element.slice(1);
}
 
function displays(element){
    console.log(element);
}