//queue in data structure is a linear which follow FIFO rule(First In First Out)
//use shift and unShift


//function for queue.
function queue1(arr){
    console.log("the length of queue is : ", arr.length)
    for(i=0; i<=arr.length; i++){
        console.log(arr[i])
    }
}


//shifted the first element of queue.
let arr = [12,23,45,67,45,78]
// console.log("the queue is :", arr)
// arr1 = arr.shift();//arr1 is return the value which is shifted out.
// console.log("the shifted element is :",arr1)//12 is shifted (removed).
// console.log("the length of queue is : ", arr.length)

// console.log("the queue is :", arr)
queue1(arr);

//shifted the first element of queue.
arr2 = arr.shift();
console.log("the shifted element is :",arr2)//23 is shifted (removed).
console.log("the length is: ", arr.length)

for(i=0; i<=arr.length; i++){
    console.log(arr[i])
}


//now unshifted (inserted) the element the in queue.
let s = [12,20,30,40,56,99]

for(i=0; i<s.length; i++){
    console.log(s[i])
}
console.log("first length is:", s.length )
s1 = s.unshift(12,23,44)//s1 return the array of new length.
// console.log("after insert length is:", s.length)
console.log("the inserted element is:", s1)//length of array is 9 now

for(i=0; i<s.length; i++){
    console.log(s[i])
}

//example of bank line of customer
s.push(1,2,3)
console.log(s)

for(i=0; i<s.length; i++){
    console.log(s[i])
}
// let s2 = ["12","20","30","40","56","99"]
// s2.join("*")
// console.log(s2)