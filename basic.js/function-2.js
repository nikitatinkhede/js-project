//defining function

function greet(){
    console.log("welcome to function in js1");
    console.log("welcome to function in js2");
    console.log("welcome to function in js3");

}
//calling function
greet();
greet();
greet();


//defining function with parameter
function add(a,b){
    var c = a+b;
    console.log(c)
    // return c;
}
//calling function by passing arguments

// let result= add(2,4)
// console.log(result)
add(2,4)
add(2,10)
add(2,-4)
add(2.4,4.2)
add(false,false)



//defining function with return statement
function calculateIntrest(p,q,r){
    let intrest = (p*q*r)/100;
    return intrest;
}

var intrestAccount = calculateIntrest(10000.00,4.5,7.75);
console.log(intrestAccount);

var intrestAccount = calculateIntrest(35000.00,4.5,7.75);
console.log(intrestAccount);


function Name(){
    let name= "savi";
    console.log(name);
}
// console.log(name);
Name();

{
    
    var name1 = "nikita"; 
   
}
console.log(name1)


//passing argument then change the value
function fun1(x){
    let y = 44;
    console.log(y);
}

fun1(23);

//passing value from outside variable
let no = 100;
function fun2(no){
    console.log(no)
}
fun2(no);

function fun5(name){
    return name;
}
let result = fun5("savi")
console.log(result);



//which one come first or print first 
console.log("first the function")   
function calculate(a){
    console.log(a)
}
console.log("middle the function")
calculate(1);
console.log("outside the function")


//library function
//for square root
let square = Math.sqrt(2)
console.log(`this is the squre of 4: ${square}`)

//for return the power of number
let power = Math.pow(2,3)
console.log(power)

//for toUpperCase
let Name1 = "nikita";
let Name2 = Name1.toUpperCase();
console.log(Name2);
// console.log(Name1.toUpperCase());


//for toLowerCase
let Namee = "NIKITA";
let Name3 = Namee.toUpperCase();
console.log(Name3);
// console.log(Namee.toLowerCase());
