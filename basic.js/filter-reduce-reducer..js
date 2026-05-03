//filter array and its return the new array
const numbers = [1, 2, 3, 4, 5, 6]
console.log(numbers)

//filter array with more than 2
let numGT2 = numbers.filter(function(ele){
    return ele > 2
})
console.log(numGT2)

//same with arrow function
// let numGT = numbers.filter((ele)=>{return ele > 2})
// console.log(numGT)
let numGT = numbers.filter(ele=>ele>2)
console.log(numGT)

//reduce method
//reduce method is used to reduce the array to a single value (also called rigretion)
//example of grinder machine we add 1 by 1 and get one result.

// to reduce method give callback function called as reducer.
const numbers1 = [1, 2, 3, 4, 5]

let num3 = numbers1.reduce((total,ele)=>total+ele,0)
console.log(num3)


let num4 = numbers1.reduce((total,ele)=>total*ele,1)
console.log(num4)