// Closures in Javascript : 

// Closures in Js are the inner functions which remembers the variables from the outer (parent) scope even after the execution of the outer function.


// Example 1: 
function outer(){
    let name = "eraser"

    function inner() {
        return `I Create diagrams on ${name}.io`
    }
    return inner()
}

let fn = outer()
console.log(fn)


// In the above example the inner function is a closure which still remembers the variable name even after the execution of the outer function. 

// This occurs because Javascript follows lexical scope which means the functions does not remember where they are called they remembers where they are created.


// Example 2 :
function outer2(){
    let value = 2

    return function inner2(){
        value++
        return value
    }
}

let fn2 = outer2()
console.log(fn2())
console.log(fn2())