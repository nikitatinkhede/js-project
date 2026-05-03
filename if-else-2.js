var a=40, b=20;

if(a>b){
   console.log("max:", a);
}else{
    console.log("max:", b);
}


//without curly brace
if(a>b)
    console.log("max:", a);
else
     console.log("max:", b);

     
if(a>b){
    console.log("max:", a);// two statements give error give curly brace
    console.log("max:", a);
}
else
    console.log("max:", b);



var x=20, y=5, z=12;//true + true = true and all false
//&& operator(true)
if(x>y && x>z){
    console.log("max x:", x);
}
else if(y>z){
    console.log("max y:", y);
}
else{
    console.log("max z:", z);
}

//|| operator(false)


var x=1, y=20, z=2234;
if(x>y || y>z){
    console.log("max x:", x);
}
else if(y>z){
    console.log("max y:", y);
}
else{
    console.log("max z:", z);
}
