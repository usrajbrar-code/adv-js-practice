// Javascript has asynchronous behaviour:

// Synchronous Behaviour : Code executes line by line (Blocking)
// Asynchronous Behaviour : Code executes without stoping and handles rest after


// Example to understand the asynchronous behaviour of the javascript

console.log("start")

setTimeout(() => {
    console.log("Async task")
}, 3000);

console.log("end")

// Output : 

// start
// end
// Async task

// This behavior is known as asynchronous behavior of Javascript

// Javascript is single threaded but still handles Asynchronous behaviour using the following : 

// Call stack
// Event loop
// Web API's
// Callback Queues

// Flow of Timer function : Call stack -> Web API's -> Queues -> event loop -> call stack
