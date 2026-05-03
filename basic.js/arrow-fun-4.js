//arrow function is introduce in ES6 (ECMA6)2015
//it allow to write inline function
//parenthesis are optional if have single parameter.
//if function body has single statement then curly braces are optional


//using arrow function
let arrow = (a)=>{
    console.log(a)
}
arrow("hello");


//using inline function with single parameter and with single statement
let greeting = personName => "hello"+" "+ personName
//greeting("savi")not use bec using inline arrow function
console.log("the name of person:",greeting("savi"))


//arrow function with two parameter
//and with one statement so need to curly braces
//not write return keyword
let add = (a,b) =>a+b
//calling add function
// console.log("addition:",add(10,20))
let result =add(10,20)
console.log("addition :", result)



//normal function 
function arithmetic (operation){
    let res = operation(8,3)
    console.log(res)
}
arithmetic((a,b)=>a+b)
arithmetic((x,y)=>x-y)
arithmetic((s,n)=>s/n)



let greeting1 = parameter => "hello"+" "+ parameter
result = greeting1("savi");
console.log(result)
// console.log(greeting1("savi"))


//inline with two parameter need parenthesis
let para = (a,b) =>a+b
console.log("addition of two no=",para(2,4))

function para1(operator){
    let rel = operator(2,3);
    console.log(rel)
}
para1((a,b) =>a+b);
para1((x,y) =>x-y)