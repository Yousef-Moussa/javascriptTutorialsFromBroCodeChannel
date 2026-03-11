// fetch is a function used for making HTTP requests to fetch resources.
// resoruces like JSON, images, files
// API interaction in asynchronouse manner over the web
// fetch(url, {options})
// options can be POST, GET, DELETE etc.




// fetch function is promise based
fetch("https://pokeapi.co/api/v2/pokemon/pikachu") // if the url doesn't work the promis will not be met
    // .then(response => console.log(response)) // status : 200 in the response means okay, if 404 means error fetching the resource
    .then(response => {
        
        if(!response.ok){
            throw new Error("Could not fetch resource");
        }
        return response.json();
    })
    .then(data => console.log(data.name))
    .catch(error => console.error(error));




console.log("=====================================================");



async function fetchData(){
    try{


        const pokemonName = document.getElementById("pokemonName").value.toLowerCase();

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`) // try typing a pokeman name in the index.html
        if(!response.ok){
            throw new Error("Could not fetch resource");
        }
        const data = await response.json();
        const pokemonSprite = data.sprites.front_default;
        const imgElement = document.getElementById("pokemonSprite");

        imgElement.src = pokemonSprite;
        imgElement.style.display = "block";
        console.log(data);
        
    }
    catch(error){
        console.error(error);
        
    }
}
