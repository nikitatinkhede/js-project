//creating Array 
//array is a collection of elements of similar datatypes.

//and each element is accessed using an index no and it begins with 0.

//which can be either int or string
//array is a continuous memory allocation in RAM.
let arr = [10,20,30,40,50]
console.log(arr[3])
console.log(arr[0])
console.log(arr[2])
console.log(arr[4])
console.log(arr[1])


//size of array
console.log("size of array is = ",arr.length)

//iterating over array using for loop
for(let i=0; i<arr.length; i++){
    console.log(arr[i])
}

//with = 
for(let i=0; i<=arr.length; i++){
    if(i == 2){
        continue;
    }
    else{
        console.log(arr[i])
    }
}

//using for of loop
console.log("using for....of loop")
// for (let ele of arr){
//     console.log(ele)
// }

for(let ele of arr){
    if(ele == 20){
        continue;//break
    }else{
        console.log(ele)
    }
}

//iteration array over reverse direction

for(i=arr.length-1;i>=0;i--){
    console.log(arr[i])
}

for(i=arr.length-1; i>0; i--){
    console.log(arr[i])
}

for(let i=5; i>=0; i--){
    console.log(i)
}

//every array in js is object
//for in loop

let student = {
    name:"Savi",
    rollNo:12
}
for (let key in student){
    console.log(`${key}=>${student[key]}`)


//salary example
let salary = {
    "Savi": 10000,
    "Rohan": 20000,
    "Amit": 30000
}
for(let key in salary){
    // console.log(`${key}=>${salary[key]}`)
 
    let salary1 = "$" + salary[key];
    console.log(`${key}:${salary1}`)
}



}
for (let q in arr){
    console.log(q)
}

for (let aw of arr){
    console.log(aw)
}

//forEach method 
//is use to iterate over array
//the forEach method call the function and iterate over an array element

let collection = ["savi","jyoti","nitin"]

//using normal function
collection.forEach(function fun(item){
    console.log(item+1)
})


// function fun(item){
//     console.log(item)
// }


//using anonymous function
collection.forEach(function(ele){
    console.log(ele)
})

//using arrow function
collection.forEach((ele1)=>{
    console.log(ele1)
})

const string = "code"
// iterate over string print singe word c,o,d,e
for (let i = 0; i < string.length; i++){
    console.log(string[i])
}
//iterate  string with for of loop return word c,o,d,e
for (let ele2 of string){
    console.log(ele2)
}

//iterate string with for in loop return index no ,0,1,2,3
for (let ele2 in string){
    console.log(ele2)
}

