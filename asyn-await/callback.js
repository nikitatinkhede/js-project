function sum1(callback){
    setTimeout(()=>{
        console.log("the function sum1")
        callback()
    },2000)
}

function sum2(callback){
    setTimeout(()=>{
        console.log("the function sum2")
        callback()
    },1000)
}

function sum3(callback){
    setTimeout(()=>{
        console.log("the function sum3")
        // callback()
    },3000)
}

sum1(()=>{
    sum2(()=>{
        sum3();
    })
})
