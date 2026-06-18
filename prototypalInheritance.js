// Prototypal Inheritance means that an object can inherit methods and properties from another object using a hidden property [__proto__]

// Creating a functional constructor then embedding a function into it and creating different objects that can access its methods and properties:

function employeeDetails(name, id){
    this.name = name
    this.id = id
}

employeeDetails.prototype.statement = function() {
    return `Employee Name : ${this.name} \nId : ${this.id}`
}

let user1 = new employeeDetails("Rakesh", 342)
let user2 = new employeeDetails("Gupta", 733)

console.log(user1.statement())
console.log(user2.statement())