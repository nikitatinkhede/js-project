//Example=1 of function to check the even odd number.
//with anonymous function
// let checkNo = function(num){
    // let num =100;
    // if (num % 2 == 0) {
        // console.log(num + " is even");
        // return num + " is even";
    // }
    // else {
        // console.log(num + " is odd");
        // return num + " is odd";
    // }
// }
// let result = checkNo(100);
// console.log(result)



//example 2 of function to check the prime no by passing no in parameter
// function prime(num){
//         var num = 17;
//         if(num<1){
//             console.log( num + " is not a prime number");
//         }else{
//             console.log(num + " is a prime number");
//         }
//     }
// prime();



//Example 3 write the function to print fibonacci series.
// function printFibonacciNo(terms) {
//     let a = 0, b = 1;
//     console.log("Fibonacci series:");

//     for (let i = 0; i < terms; i++) {
        // console.log(a); // Print the current number

//         const next = a + b; 
//         a = b;
//         b = next;     
//     }
// }
// printFibonacciNo(5); // Prints the first 5 Fibonacci numbers



//example 4 write the function to find  check whether the passed year in leap year or not.
// function leapYear(year) {
//     var year =2023;
//     if (year % 4 === 0) {
//         if (year % 100 === 0) {
//             // If divisible by 100, it must also be divisible by 400 to be a leap year
//             return year % 400 === 0;
//         }
//         return true; // Divisible by 4 but not by 100
//     }
//     return false; // Not divisible by 4
// }
// leapYear();


//Example5 write the sum of three digit number using function
// function sumOfDigit(num1,num2,num3){
//     sum = num1 + num2 + num3;
//     return sum;
// }
//calling the function
// console.log(sumOfDigit(10,20,30))
// let res = sumOfDigit(100,200,300);
// console.log(`sum of three digit number is = ${res}`);


//Example 6 write a function to find factorial of any positive number to the function

function factNo(num){
    for (let i = 1; i <= num; i++) {
        let factorial = 1
        factorial *= i; // Multiply factorial by the current number
        console.log(i)
    }
    // return factorial;
}
factNo(5)