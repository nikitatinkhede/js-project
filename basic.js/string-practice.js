//the string is just like array 
//the string is immutable(can not change)means when operation perform the result will be in new string
//the string use in single quote or double quote

//the ES6 allow the template literals to use in string

let string = "apple"//'apple'
console.log(string)
console.log(string.length)

console.log(`this is ans = ${string}`)

let info = `this the code of = ${string}`
console.log(info)

let name1 = "savi";
age =23;
let studDetails = `studentName:${name1} and age:${age}`
console.log(studDetails)



//string operations

//for index
let str = "savitinkhede"
console.log(str[4])

//indexOf
let str1 = "savi tinkhede"
console.log(str1.indexOf("t"))

//lastIndexOf
let str2 = "savi tinkhetde"
console.log(str2.lastIndexOf("t"))

//chatAt

let obj = "green"
let message = ""
switch(obj){
    case "red":
        message = "stop";
        break;
        
        default:
            message="this is default case";
    case "green":
        message = "go";
        break;
        case "yellow":
            message = "slow down";
            break;

}


