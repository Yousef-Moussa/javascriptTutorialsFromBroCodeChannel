function generatePassword(length, includeLowerCase,
     includeUpperCase, includeNumbers, includeSymbols){

        const allLowerCaseChars = `abcdefghijklnmopqrstuvwxyz`;
        const allUpperCaseChars = `ABCDEFGHIJKLNMOPQRSTUVWXYZ`;
        const numberChars = `0123456789`;
        const symbolChars = `¬!"£$%^&*()_+?/`;

        let allowedChars = '';
        let password = '';

        allowedChars += includeLowerCase ? allLowerCaseChars : '';
        allowedChars += includeUpperCase ? allUpperCaseChars : '';
        allowedChars += includeNumbers ? numberChars : '';
        allowedChars += includeSymbols ? symbolChars : '';

        if(length <=0){
            return `(password length must be at least 1)`;
        }
        if(allowedChars.length ===0){
            return `(you must at least key in one type of character)`;
        }
        for(let i =0; i<length ; i++){
            const randomIndex = Math.floor(Math.random()*allowedChars.length);
            password +=allowedChars[randomIndex];
        }
        
        return password;
}
// change these to manipulate the password output.
const passwordLength = 12;
const includeLowerCase = true; 
const includeUpperCase = true;
const includeNumbers = true;
const includeSymbols = true;




const password = generatePassword(passwordLength,
                                includeLowerCase,
                                includeUpperCase,
                                includeNumbers,
                                includeSymbols);


console.log(`Generated password ${password}`);
