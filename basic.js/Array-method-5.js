let arr =[10,20,30,40,50]
console.log(arr[0]) // 10
console.log(arr[4]) // 50


//sorting array in ascending order with not proper number.
let arr1 = [10,60,30,50,20]
arr1.sort()
console.log("array sorted in ascending order:",arr1)


//array sort in descending order by compare function
let arr2 = [10,20,30,40,50]
arr2.sort(function(e1,e2){
    if(e1>e2)
        return -1
    else if(e1<e2)
        return 1
    else
        return 0
})
console.log(`the array sorted in descending order is:${arr2}`)

//ternary operator
arr2.sort((e1,e2)=>e1>e2?1:-1)
console.log(`the array sorted in ascending order is:${arr2}`)

arr2.sort((e1,e2)=>e1>e2?-1:1)
console.log(`the array sorted in descending order is:${arr2}`)


//with ascending order
let num = [45,76,213,88,11,46,33,13,122,14]
num.sort((e1,e2)=>e1>e2?1:-1)
console.log(num)

//with desending order
num.sort((e1,e2)=>e1>e2?-1:1)
console.log(num)

let arrName = ["nikita", "savi", "jyoti", "shantanu", "nitin"]
arrName.sort((e1,e2)=>e1>e1?1:-1)
console.log(arrName)

//sorting array using arrow function as compare function
// Arr.sort((e1,e2)=>e1>e2?1:-1)
// console.log(arr)

let arrNum =[45,7,23,89,16,543,219,6,2]//with first digit sort 1, 2, 3
arrNum.sort()
console.log(arrNum)

//using compare function
arrNum.sort((e1,e2)=>e1>e2?1:-1)
console.log(arrNum)

//using compare function
arrNum.sort((e1,e2)=>e1>e2?-1:1)
console.log(arrNum)

let studList = ["nikita","savi","jyoti","zeba","yogesh","krutika","shalini"]
studList.sort((n1,n2)=>n1>n2?1:-1)
console.log(studList)


//filter array method
let no = [50,60,40,10,30,20]
console.log(no)

//ele is the element of array
let noGT30 =no.filter(function(ele){
    if(ele>30){
        return true
    }
})
console.log(noGT30)

let noGT301= no.filter(ele=>ele>30)
console.log(noGT301)

let noGT302= no.filter(ele=>ele<=30)
console.log(noGT302)

//reduction and (reduce means = aggrigation) result
//to print single result
//example of mixture grinder to mix all(reduce) and get 1 result.


let sum1 = [40,20,30,10,50]
console.log(sum1)
//acc accumulator to get result
let noSum = sum1.reduce((acc,ele)=>acc+ele ,0)
console.log(noSum)

let product = sum1.reduce((acc,ele)=>acc*ele ,1)//if write 0 then it will be 0
console.log("multiply of no:",product)

//slicing array to get portion of array
let arr3 = [10,20,30,40,50,60,70]
console.log(arr3)

let Arr1 = arr3.slice(2)
console.log(Arr1)

//get the portion of array from index 2 to 5
let Arr2 = arr3.slice(2,5)
console.log(Arr2)


//splice method is used to get insert new element in an array
let Aee = [10,20,30,40]
console.log(Aee)
console.log(Aee.length)

//insert 50,60,70 at index no.4
//0 represent to delete any element
Aee.splice(3,0,50,60,70)//4
console.log(Aee)
console.log(Aee.length)

//removing element
Aee.splice(3,2)
console.log(Aee)
console.log(Aee.length)