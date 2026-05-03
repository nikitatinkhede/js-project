// const sum = (a,b) => {
//     console.log("the sum of a and b is :" + (a+b))
// }
// let b = setTimeout(sum, 2000, 2, 3)
// clearTimeout(b)


//setInterval that run the fun again and again with given interval time
// const sum1 = (a,b) => {
//     console.log("the sum of a and b is :" + (a+b))
// }
// setInterval(sum1, 1000, 2,3)

// let count = 0;
// let sum = ()=>{
//     count += 1;
//     console.log(count);

//     if(count === 5){
//         clearInterval(sum)
//     }
// }
// setInterval(sum,4000)
let obj=[];
let str = "this is my name"

for(let x of str){
    if(obj[x]){
        obj[x]+=1
    }else{
        obj[x] = 1
    }
}

console.log(obj)

let a=10;
a=20;
console.log(a)

let fname = "savi";
let age = "24";

age = fname

console.log(age)