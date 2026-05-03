//stack and queue
//to arrang the data one by one. use in data structure.
//fifo and lifo
//push and pop

let numStack = [10,20,30,40,50]
console.log(numStack.length)
for(i=numStack.length-1; i>=0; i--){
    console.log(numStack[i])
}

//removing top of the stack.//LIFO(last in first out)
let ele = numStack.pop();
console.log("now removed element is :",ele)
console.log(`the length of stack is ${numStack.length}`)

for(i=numStack.length-1; i>=0; i--){
    console.log(numStack[i])
}

let ele1 = numStack.pop()
console.log("now removed element is :", ele1)
console.log(`the length of stack is ${numStack.length}`)

for(i=numStack.length-1; i>=0; i--){
    console.log(numStack[i])
}


let ele2 = numStack.pop()
console.log(`noe removed element is ${ele2}`)
console.log(`the length of stack is: ${numStack.length}`)

for(i=numStack.length-1; i>=0; i--){
    console.log(numStack[i])
}



//push element and adding new element to the top of stack
let arr = [12,78,97,77]
arr.push(123)
console.log("the new inserted value is :", arr)
console.log("Now push the element and length is :",arr.length)
displayStack()
// for(i=arr.length-1; i>=0; i--){
//     console.log(arr[i])
// }

arr.push(111)
console.log("now the new inserted value is : ", arr)
console.log("the length is : ", arr.length)
displayStack()
function displayStack(){
    for(i=arr.length-1; i>=0; i--){
        console.log(arr[i])
    }
}

//multiple element can inserts 
let arr1 = [12,78,97,77]
arr1.push(76,78,99)
console.log(arr1)
// let el = arr1.push(3,56,78)
// console.log(el)
