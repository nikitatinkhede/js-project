//Anonymous function
//the function without name is anonymous function

//also called callback function which get automatically call based on an event

//function can be passed as an argument to another function 

//can be returned in the form of result within another function

let addition = function(a,b){
    c = a+b;
    console.log(`addition of two no ${c}`)
}
//calling Anonymous function
addition(5,5);



let x = 500;
function sum(y){
    console.log(y);
}
sum(x);

//passing anonymous function as an argument in another function
function sum1(sum){
    sum(100,200);
}
sum1(addition)//passing the anonymous function to another function



//the anonymous function can be returned as a result from within another function.
//the arithmatic function returning the anonymous function as a result.

function arithmatic(){
    //passing anonymous function as a nested function
    let multiply = function(x,y){
        return x*y;//returning the result of multiply
    } 
    return multiply;//returning the anonymous function within arithmatic function.
}

let mul = arithmatic();
let result = mul(5,5);
console.log(`the result of multiplication is result`);

// result = arithmetic()(14,8);// two line of code in one line
// console.log("multiplication:", result);


//example 1
let one = function(name1,name2){
    let fullname = name1+" "+name2;
    console.log(fullname)
}

one("savi","tinkhede");

function add1(join){
    join("nikita","tinkhede");
}
add1(one)

//example 2
function division(){
    let sum = function(x,y){
        return x/y;//returning the result of sum
    }
    return sum;//returning the anonymous function within division function.
}

let mul1 = division();
let result1 = mul1(10,2);
console.log(`the result of division is ${result1}`);