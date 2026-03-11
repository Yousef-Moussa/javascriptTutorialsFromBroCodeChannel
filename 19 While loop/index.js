// while loops // boring shit




// WAY 1
// // try to not write anything and press OK, try also seeing the console before and after inputing your name.
// let username = '';

// while(username === '' || username === null ){ // try also pressing cancel.

//     username = window.prompt(`Enter your name kid: `);
// }

// console.log(`With no tom hanks to bring it home.`);

// WAY 2

let loggedIn = false;

let username;
let password;

while(!loggedIn){
    username = window.prompt(`Enter your username sir: `);
    password = window.prompt(`Enter your password: `)


    if(username === 'confidential' && password ==='confidential'){

        loggedIn = true;
        console.log(`You are logged in Kid`);
    }
    else{
        console.log(`INVALID KID TRY AGAIN`);
    }

}


// // WAY 3 , just understand it.

// let loggedIn1 = true;

// let username1;
// let password1;

// do{
//     username1 = window.prompt(`Enter your username sir: `);
//     password1 = window.prompt(`Enter your password: `)


//     if(username1 === 'confidential' && password1 ==='confidential'){

//         loggedIn1 = true;
//         console.log(`You are logged in Kid`);
//     }
//     else{
//         console.log(`INVALID KID TRY AGAIN`);
//     }

// }while(!loggedIn1)