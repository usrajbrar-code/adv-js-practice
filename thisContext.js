// this keyword inside a method of an object refers to the context of the object which includes that method in which this keyword resides (it depends on where it is called)

let person = {
    name : "Varun",
    detail() {
        console.log(`Your name is ${this.name}`)
    }
}

let fn = person.detail
fn()

// It will result in 'Your name is undefined'

//1. Using bind method:

let person = {
  name: "Varun",
  detail() {
    console.log(`Your name is ${this.name}`);
  },
};

let anObject = {
    name: "Veer"
}
let fn = person.detail.bind(anObject)
fn()

// OR

let person = {
  name: "Varun",
  detail() {
    console.log(`Your name is ${this.name}`);
  },
};

let fn = person.detail.bind({name : "Vijay"})
fn()


// bind function is used for bindind context

// Bind does not executes immediately and returns and new function

//2. Using call method:

let person = {
  name: "Varun",
  detail(age) {
    console.log(`Your name is ${this.name} and ${age}`);
  },
};

user1 = {
    name : "Jass"
}
person.detail.call(user1, 20)

// Call executes immediately and does not return a new function

//3. Using apply method:

let person = {
  name: "Varun",
  detail(age) {
    console.log(`Your name is ${this.name} and ${age}`);
  },
};

user2 = {
    name : "John"
}

person.detail.apply(user2, [20])

// Call executes immediately but passes arugements in array
