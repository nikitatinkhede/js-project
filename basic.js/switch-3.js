let days = "Tue"

switch(days){
    case "Mon":console.log("project presentation");
    // break;
    case "Tue":console.log("project presentation 1");
    break;
    case "Wed":console.log("project presentation 2");
    break;
    case "Thu":console.log("project presentation 3");
    break;
}

// The switch-case statement execute the different block of scope based on value that you given in expression

//example 1

let trafficSignal ="red"
let message = ""

switch(trafficSignal){
    case "red":console.log("this is red color");
        break;
    //   default : "not fount"// can write
    case "green":
        message = "go";
        break;

    case "yellow":
            message = "slow down";
            break;

           
}

console.log(message)

// take user input for two numbers
// let number1 = Number(prompt("Enter the value of number1: "));
// let number2 = Number(prompt("Enter the value of number2: "));

// take user input to select an operator 
// const operator = prompt("Enter a operator ( either +, -, * or / ): ");

// switch(operator) {

//     case "+":
//         result = number1 + number2;
//         console.log(`${number1} + ${number2} = ${result}`);
//         break;

//     case "-":
//         result = number1 - number2;
//         console.log(`${number1} - ${number2} = ${result}`);
//         break;

//     case "*":
//         result = number1 * number2;
//         console.log(`${number1} * ${number2} = ${result}`);
//         break;

//     case "/":
//         result = number1 / number2;
//         console.log(`${number1} / ${number2} = ${result}`);
//         break;

//     default:
//         console.log("Invalid operator");
// }
