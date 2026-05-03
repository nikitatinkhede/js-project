//var and let 

//var is a function scope

function fun1(){
    if(true){
        var a=10;
        console.log(a)
    }//end of if block
    let b = 121;
    console.log(b)
}//end of function

//console.log(a) --- cannot print bec its outside function scope

fun1();


//let keyword its block scope

function fun2(){
    if(true){
        let b=20;
        console.log(b);
    }
    // console.log(b);//will not print bec its outside the block scope
}
fun2()

//re-declaration allow to var
function fun3(x){
    console.log(x);//40 will print

    var x=50;//redeclaration will be allow in var keyword
    console.log(x);//50 will print
}

fun3(40)


//re-declaration not allow to let
function fun4(x){

   
    console.log(x);//40 will print

   // let x=50;//redeclaration will be allow in var keyword
    //console.log(x);//50 will print
}

fun4(40)

//const (the value of const never change)

const q=10;
q=20;//not to allow same
console.log(q)

// q=40;
// console.log(q)

//var allow to re-declare.
var a= 20;
var a =56;
console.log(a)

