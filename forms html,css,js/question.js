function outer(){
    let count = 0;

    return function inner1(){
        count ++;
        console.log(count++);
    }
}

let counter = outer()
counter();
// counter();