function pro1(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("this is pro1 function")
            resolve({name:"nikita"})
        },3000)
    })
}

function pro2(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("this is pro2 function")
            resolve(["order1","order2"])
        },2000)
    })
}

function pro3(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("this is pro3 function")
            resolve(['pay1','pay2','pay3'])
        },2000)
    })
}

async function fun() {
    try{
        const  [user,order, payment] = await Promise.all([pro1(),pro2(),pro3()])
        console.log([user,order,payment])
    }catch{
        console.log('error');
    }
}
fun()
// pro1()
// .then(pro3)
// .then(pro2)
// .catch(error=>console.log("error"))


async function users(userId){
    try{
        let userPromise = userId.map(id=>fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res=>res.json()))

        const user = await Promise.all(userPromise)
        console.log(user)
    }catch(err){
        console.error('error')
    }
  
}

users([1,2,3,4,5])

