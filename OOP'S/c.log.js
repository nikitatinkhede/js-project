const { resolve } = require("chart.js/helpers");

//the int no is always greater so the ans is false 
console.log("">1)
console.log({}>1)//give false bec obj is greater here
console.log(""==true)
console.log("greater" > "elephant")


// let promise = new Promise((resolve,reject)=>{
//     let success = true
    
//     setTimeout(()=>{
//         if(success){
//             resolve("success")
//         }else{
//             reject("fail")
//         }
//     },4000)
// });

// promise
// .then((data)=>{
//     console.log("success",data)
// }).catch((err)=>{
//     console.log(err)
// })


// fetch("https://jsonplaceholder.typicode.com/users/1")
// .then(response=>response.json())
// .then((data)=>{
//     console.log({"userName":data.name})
// })
// .catch((err)=>{
//     console.error(err)
// }).finally(() => console.log("🎉 Done!"));


// function load(id){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             let users={1:"savi", 2:"sanvi"}
//             if(users[id]){
//                 resolve(users[id])
//             }else[
//                 reject("ID not found")
//             ]
//         },2000)
//     })
//     // return promise
// }

// load(1)
// .then((data)=>{
//     console.log("id is name",data)
// })
// .catch((err)=>{err})
// .finally("id found successfully")



// const fakeApiCall = () => {
//     return new Promise((resolve, reject) => {
//       const success = Math.random() < 0.5;
  
//       setTimeout(() => {
//         if (success) {
//           resolve("Data received successfully!");
//         } else {
//           reject("Failed to fetch data.");
//         }
//       }, 1000);
//     });
//   };
  
//   // Handling success & error:
//   fakeApiCall()
//     .then((data) => {
//       console.log("✅ Success:", data);
//     })
//     .catch((err) => {
//       console.log("❌ Error:", err);
//     });



//get user data

// async function Details(userId){
//     try{
//         //fetch user details by their id
//         let data = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
//         let res = await data.json()
//         console.log(`userId is ${res.name}`)

//         //fetch email by id
//         let email = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
//         let emailId = await email.json()
//         console.log(`${res.name}'s email is ${emailId.email}`)

//         //fetch uder post by id
//         let posts = await  fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
//         let postRes = await posts.json
//         console.log(`${res.name}'s post : ${postRes.length}`)

//         //fetch their comments on post

//         if(postRes.length > 0){
//             let postId = postRes[0].id
//             let postComments = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
//             let comments = await postComments.json()
//             console.log(`comments is ${comments}`);
//         }else{
//             console.log("comment not found");
            
//         }

//     }catch(err){
//         console.log("error",err);
        
//     }
// }

// Details(10)


// async function Load(){
//     try{
//         const userData = await fetch(`https://jsonplaceholder.typicode.com/users/1`)
//         const Data = await userData.json()
//         console.log(`user name is ${Data.name} and mail id is ${Data.email}`)
//     }catch(err){
//         console.error("error data not found")
//     }
// }
// Load();

// async function userData(){
//     try{
//         const data = await fetch(`https://jsonplaceholder.typicode.com/users/1`)

//         if(!data.ok){
//             // const userName = await data.json()
//             // console.log(`${userName.name}`)
//             console.log("nill")
//         }

//         const userName = await data.json()
//         console.log(`${userName}`)

//     }catch(err){
//         console.error("not data found")
//     }
// }

// userData()


function Code(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("it will be start in 2 sec")
        },2000);
    });
}

async function load(){
    console.log("start");
    const data = await Code();
    console.log(data)
    console.log("end")
}

load()