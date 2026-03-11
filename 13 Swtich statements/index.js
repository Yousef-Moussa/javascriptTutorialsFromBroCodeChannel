// the break is to prevent all the outputs that's after the right output. In terms of cases


let day = 0;


switch(day){
    case 1:
        console.log(`It is Monday`);
    break;
    case 2:
        console.log(`It is Tuesday`);
    break;
    case 3:
        console.log(`It is Wednesday`);
    break;
    case 4:
        console.log(`It is Thursday`);
    break;
    case 5:
        console.log(`It is Friday`);
    break;
    case 6:
        console.log(`It is Sataurday`);
    break;
    case 7:
        console.log(`It is Sunday`);
    break;
    default:
        console.log(`Crowd goes bananas`);
}   




let grade = 90;


switch(true){ // if true is equal to true
    case grade>=90:
        console.log(`A`);
    break;
    case grade>=80:
        console.log(`B`);
    break;
    case grade>=70:
        console.log(`C`);
    break;
    case grade>=60:
        console.log(`D`);
    break;
    case grade>=50:
        console.log(`F`);
    break;
    default:
        console.log(`You are a Failure`);
}   