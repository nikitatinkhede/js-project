//slice the array element
let sl = [20,70,89,70,65,44]
console.log(sl.length)

let sl2 = sl.slice(1)
console.log(sl2) // [70, 89, 70, 65, 44]

let sl1 = sl.slice(1,3)
console.log(sl1)//[70,89]

//splice() method is used to insert new element in array
let sp = [12,56,868,99,56575]
console.log(sp.length)
//(index.no, how many element to delete, how many element to insert)
 sp.splice(1,2,99,88,99)
console.log(sp)
console.log(sp.length)



//delete array element
let del = [23,566,78,89,98,88]
console.log(`the first num is= ${del}`)
delete del[3]
console.log(`now the current seq is = ${del}`)

//concatinate array
let c1 = ["hello!"]
let c2 = ["sir how are you"]
// let c = c1.concat(c2)
let c = c1 + " " + c2
console.log(c.toString())

let t1 = ["hello"]
let t2 = ["how are you sir"]
let t3 = ["how is all going"]
let t = t1.concat(t2,t3)
// let t = t1.concat(t2).concat(t3)
// let t = t1 + " " + t2 + " " + t3;
console.log(t.toString())



//updating array element using map with anonymous function.
const arr = [10,20,30,40,50]

let rel = arr.map(function(current){
    return current * 2
})
console.log(rel)

const fruits = new Map();

// Set Map Values
fruits.set("apple",`nikita got : 500`);
fruits.set("bananas", 300);
fruits.set("oranges", 200);

//grt the value of key apple is 500
console.log(fruits.get("apple"))

for(let x of fruits.values()){
    console.log(`${x}`)
}


// let frt = fruits.reduce((total,cur)=>total+cur,0)
// console.log(frt)