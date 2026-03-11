// id="myCheckBox" id="visaButton" id="masterButton" id="debitButton" id="mySubmit"
//
//    <label id="subResult">Nope</label>
//    <label id="paymentResult">Yup</label>


const myCheckBox = document.getElementById(`myCheckBox`);
const visaButton = document.getElementById(`visaButton`);
const masterButton = document.getElementById(`masterButton`);
const debitButton = document.getElementById(`debitButton`);
const mySubmit = document.getElementById(`mySubmit`);
const subResult = document.getElementById(`subResult`);
const paymentResult = document.getElementById(`paymentResult`);

mySubmit.onclick = function(){

    if(myCheckBox.checked){ // checked checks? // Checked property? hehe
        subResult.textContent = `You are Subscribed`;
    }
    else{
        subResult.textContent = `You are NOT Subscribed`;
    }

    if(visaButton.checked){
        paymentResult.textContent = `You are using visa`
    }
    else if(masterButton.checked){
        paymentResult.textContent= `You are paying with masterCard you fat jack ass`
    }
    else if(debitButton.checked){
        paymentResult.textContent= `You are striaght up paying with Debit card, my G`
    }
    else{
        paymentResult.textContent=`You are a jack ass for not selecting a payment method`
    }


}