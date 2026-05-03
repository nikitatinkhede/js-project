let city ="Dehradund"
console.log(`${city.length}`)



console.log(city[3])
console.log(city.charAt(5))



//return 1st index of 'd'
console.log(city.indexOf('d'))

//return last index of 'd'
console.log(city.lastIndexOf('d'))



//concatination 2 string

let msg1 ="savi";

let message = msg1 + " " + "tinkhede"; 
console.log(message)

let msg2 = "savi" + " " + "tinkhede";
console.log(msg2)

let msg3 = "nikita"
 msg3 +=" " +"tinkhede"
 console.log(msg3)

console.log(msg3.toUpperCase())


//split()
let sentence = "pune is the educational city and IT hub of india";
let words = sentence.split('')
// console.log(words)
for(let word of sentence){
    console.log(word)
}

let somewords = sentence.split('',10)
for(let word of somewords){
    console.log(word)
}

let cites = "pune,nagpur,delhi,nashik,mumbai,banglore"
let cities = cites.split(',');
// cities.forEach((city)=>console.log(city))
for(let city of cities){
    console.log(city)
}

// let resl =cities.map(function(city){
//     return city.toUpperCase()
// })
// console.log(resl)

//trim()
let rel = "   savi   ";
console.log(rel.length)//10
console.log(rel.trim())//savi
console.log(rel.length)//6

//