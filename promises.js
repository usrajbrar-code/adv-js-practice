// Promises are the objects that are used to handle delays or Asynchronous behaviour of Javascript.

// A Promise is created the following way:

let promise = new Promise((resolve, reject) => {
  // do something
});

// The above created promise has three states :
// 1. Resolve (Task Completed)
// 2. Reject (Task Failed)
// 3. Pending (Neither task completed nor error)


// Example 1 : 
function toDoList() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let done = true;
      if (done) {
        resolve("Task Completed");
      } else {
        reject("Task Failed!!!");
      }
    }, 3000);
  });
}

let task = toDoList();
console.log(task);

// This will show us a pending state

toDoList()
    .then((data) => {
        console.log(data)
    })
    .catch((err) => {
        console.log(err)
    })

// The above call back will give us the resolved or rejected states

// A more Practical Example of Data fetching from servers


// Example 2: 
function fetchData(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let dataFetch = false
            if(dataFetch){
                resolve ("Data Fetched successfully!")
            }
            else{
                reject ("Error Data Fetching!!!")
            }
        }, 3000);
    })
}

fetchData()
    .then((data) => console.log(data))
    .catch((err) => console.log(err))