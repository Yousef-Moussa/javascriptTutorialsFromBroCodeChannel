// object that mangaes asynchronous operations

// step 1 -> step 2 -> step 3


function  walkDog(){

    return new Promise((resolve,reject)=>{
    
        setTimeout(()=>{
        const dogWalked = true;
        if(dogWalked){
            resolve(`You walked the dog 🐕`)
        }
        else{
            reject("You didn't walk the dawg")
        }

        
    },1500)
    })


}

function  cleanKitchen(){

 return new Promise((resolve,reject)=>{
    
        setTimeout(()=>{

        const cleanedKitchen = true;

        if(cleanKitchen){
            resolve("You clean the kitchen ")
        }
        else{
            reject("You DIDN'T clean the kitchen ")
        }
        
    },2500)
 })

}

function  takeOutTrash(){

 return new Promise((resolve,reject)=>{


        setTimeout(()=>{

        const trashOut = true; // try setting this to false

        if(trashOut){
            resolve("You took out the trash")
        }
        else{
            reject("You didn't take out the trash")
        }

    },500)

 })
}

walkDog().then((value)=>{console.log(value); return cleanKitchen()})
        .then((value)=>{console.log(value); return takeOutTrash()})
        .then((value)=>{console.log(value); console.log("all tasks are done")})
        .catch(error=>console.log(error))






// OLD WAY USING CALLBACK HELL


// function  walkDog(callback){
//     setTimeout(()=>{
//         console.log("You walk the dog 🐕");
//         callback();
//     },1500)
// }

// function  cleanKitchen(callback){
//     setTimeout(()=>{
//         console.log("You clean the kitchen ");
//         callback();
//     },2500)
// }

// function  takeOutTrash(callback){
//     setTimeout(()=>{
//         console.log("You take out the trash ");
//         callback();
//     },500)
// }




// walkDog(()=>{
//     cleanKitchen(()=>{
//         takeOutTrash(()=>{console.log("you finished all the chores")});
//     })
// });