// TODO: Create a global variable called globalCount
  let globalCount = 0;

// TODO: Create a function that demonstrates local scope
function demonstrateLocalScope() {
  let localCount=10;
  console.log('inside demonstrateLocalScope - localCount:', localCount);
  console.log('inside demonstrateLocalScope - globalCount:', globalCount );
}

// TODO: Create a function that tries to modify both variables
function modifyVariables() {
globalCount += 5;
console.log('Inside modifyVariables - updated globalCount:', globalCount);

try {
localCount += 5;
} catch (error) {
console.log('Cannot modify localCount outside its scope:', error.message);
}
}

// Run the scope demonstrations
demonstrateLocalScope();
modifyVariables();
console.log('Outside functions - globalCount is now:', globalCount);

// TODO: Create a Student constructor function
function Student(firstName, lastName, age, course) {
  this.firstName = Kauthar;
  this.lastName = Spadonie;
  this.age = 25;
  this.course = Coding;
  return Hi, 'I'm ${this.firstName} (${this.age}),  ${this.course}'.
}



// TODO: Create several student instances
const student1 = new Student("Thabo", "Mokoena", 20, "Web Development");
const student2 = new Student("Chloe", "van der Merwe", 22, "Data Science");
const student3 = new Student("Liam", "Naidoo", 19, "Cybersecurity");

// TODO: Create an object literal with nested properties 
const course = {
  title: "Full-Stack Web Development",
  durationMonths: 6,
  campus: {
    city: "Cape Town",
    suburb: "Landsdown",
    room: "314"
  },
  instructor: {
    name: "Kauthar Spadonie",
    email: "kautharspadonie11@gmail.com"
  }
};


console.log(course.title);           
console.log(course.campus.city);     
console.log(course.instructor.name);