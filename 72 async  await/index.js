// async functions are to return a promise
// await function makes an async function wait for a promise.

// try setting a chore to false and check the result.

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


// cannot use await without async.
async function doChores(){

    try{
    const walkDogResult = await walkDog();
    console.log(walkDogResult);
    
    const cleanKitchenResult = await cleanKitchen();
    console.log(cleanKitchenResult);
    
    const takeOutTrashResult = await takeOutTrash();
    console.log(takeOutTrashResult);

    console.log("you finished all the shores");
    }
    catch(error){
        console.log(error);
        
    }
}


// we use this 
doChores();


// instead of this
// walkDog().then((value)=>{console.log(value); return cleanKitchen()})
//         .then((value)=>{console.log(value); return takeOutTrash()})
//         .then((value)=>{console.log(value); console.log("all tasks are done")})
//         .catch(error=>console.log(error))