// easy way
let username;

username = window.prompt(`What's your user name`);


console.log(username);

// tough and rough way

let user;
document.getElementById('mySubmit').onclick = function(){


    user = document.getElementById('myText').value;
    document.getElementById('myH2').textContent = `Hello ${user} nice to meet you.`

    console.log(user);
}