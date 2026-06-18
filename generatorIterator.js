function* numberGenerator() {
    yield 1
    yield 2
    yield 3
}

let fn = numberGenerator()

console.log(fn.next().value)
console.log(fn.next().value)
console.log(fn.next().value)
console.log(fn.next().value)


// An Iterator is an object that lets to access the elements one by one.
// The Iterator that we are going to use is next() method.

// A generator is a function that can pause and resume its execution i.e. it does not executes the code in one go.



