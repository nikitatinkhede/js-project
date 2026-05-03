//if/ else inside the for loop
for(var i=0; i<5; i++){
    if(i==4){
        break;
    }else{
        console.log("i:"+i)
    }
}
console.log("hello")


//continue statement with for loop
for(var i=0; i<5; i++){
    if(i==2){
        continue;
    }else{
        console.log("i:"+i)
    }
}
console.log("hello1")