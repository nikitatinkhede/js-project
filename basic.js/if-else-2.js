//if have one statement can skip curly brace
//if
var a=30;
 if(a<50){
    console.log("if condition is true")
 }
 console.log("outside if condition")


//if else statement

var score = 95;

if(score>=90){
    console.log("passed")
}else{
    console.log("failed")
}


// let num = prompt("enter the number")

// if(num>0){
//     console.log("number greater");
// }

// console.log("outside the body")

//if....elseif....else
let x= 10;
let y= 60;
let z= 50;

if(x>y){
    console.log("true 1")
}else if (y>z) {
    console.log("true 2")
} else {
    console.log("else condition")
}

//&&
let a1= 10;
let b1= 30;
let c1= 50;

if(a1<b1 && b1<c1){
    console.log("&& is successful")
}else if (b1<c1) {
    console.log("true 2")
} else {
    console.log("else condition")
}

//||
let a2= 10;
let b2= 30;
let c2= 50;

if(a2<b2 || b2<c2){
    console.log("or is true")
}else if(b2<c2){
    console.log("2nd condition")
}else{
    console.log("else condition")
}

while(true){
    let num = 10;
    if(num>0){
        console.log("inner")
        break;
    }
    console.log("middle")
}
//    console.log("outer")

for(var i=0; i<10;i++){
    if(i==3){
        console.log("get 3 no")
        continue;
    }
    console.log(`enter the i:${i}`)
}

for(var i=0; i<10;i++){
    if(i>4 && i<9){
       
        continue;
    }
    console.log(`enter the i:${i}`)
}