for(let i=0; i<10; i++){
    console.log(i);
}

//for loop

for(var i=0; i<5; i++){
    console.log("i:",i);
}

for(var i=5; i>=0; i--){
    console.log("i:",i);
}

for(var i=5; i>0; i--){
    console.log("i:",i);
}

//nested loop(inner loop)

for(var i=0; i<5; i++){//outer loop
    for(var j=1; j<=3; j++){//inner loop
        console.log("i:"+i+ "j:"+j)
    }//end of inner loop
}//end of outer loop

//while loop

//while(condition){
    //statement
//}//end of while loop

i=0;
j=0;

while(i<5){
    while(j<5){
        console.log("i:", i, "j:",j)
        i++;
        j++;
    }
}
console.log("outside the loop")



//do while loop

//do{
    //body of loop
//}while(condition);

var i=0;
do{
   // console.log("hello")
    console.log("i:"+i+ "j:"+j);
    i++;
    j++;
}while(i<5)while(j<4);





// let x=5;
// while(x>=0){
//    if(true){
//     break;
//    }
//    console.log("outside")
// }
var i=5;
if(i>=4){
    console.log("hello!")
}