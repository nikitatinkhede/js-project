// variables

console.log('hello world')

//declaring variable in js
var a;
console.log(a)
a=10;
// console.log(a)

a=10;// int datatype
console.log(a)

b=true;// boolean datatype
console.log(b)

c="savi";  
console.log(c) 

// declaring multiple variable in single statement
var rollNo=12, studentName = "savi", marks=80; 
console.log("rollno:", rollNo) 
console.log("studentname:", studentName) 
console.log("marks:", marks) 

console.log("rollno:"+ rollNo+ "\tstudentname:"+studentName+ "\tmarks:"+marks) 
console.log("rollno:" + rollNo + "\tstudentname:"+studentName+  "\tmarks:"+marks)


var a= [10,"nikita",true]
console.log(`${a}`)

i=0;
j=0;

while(i<5){
    while(j<5){
        console.log("i:", i, "j:",j)
       
        j++;
        // i++;
    }
    i++;
}