function sun1(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("this fun 1 is resolve")
            resolve("this fun 1 is resolve")
        },2000)
    })
}

function sun2(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("this fun 2 is resolve")
            resolve("this fun 2 is resolve")
        },1000)
    })
}

function sun3(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("this fun 3 is resolve")
            resolve("this fun 3 is resolve")
        },4000)
    })
}

async function sumTime(){
    try{
        await sun1()
        await sun2()
        await sun3()
    }catch{
        console.error("showing error");
    }
}

sumTime()