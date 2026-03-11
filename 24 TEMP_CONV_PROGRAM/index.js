const textBox = document.getElementById("textBox");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelsius = document.getElementById("toCelsius");
const result = document.getElementById("result");

let temp;

function convert(){
    if(toFahrenheit.checked){
        temp = Number(textBox.value);
        temp = temp * 9/5 + 32;
        result.textContent = temp.toFixed(1) + "°F"; // to fixed adds decimel
    }
    else if(toCelsius.checked){
        temp = Number(textBox.value);
        temp = (temp -32) *(5/9);
        result.textContent = temp.toFixed(1) + "°C"; // to fixed adds decimel // press alt + 0176 to add celcius
    }
    else{
        result.textContent = "Select a unit";
    }
}