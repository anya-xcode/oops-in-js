//student management system 

// let student1 = {
//     name: "Alice",
//     age: 20,
//     grades: [56,10,90],
//     calculateAverage(grades) {
//     let total = grades.reduce((acc, grade) => acc + grade, 0);
//     return total / grades.length;
// }

// };
// let student2 = {
//     name: "Bob",
//     age: 22,
//     grades: [70,85,78],
//     calculateAverage(grades) {
//     let total = grades.reduce((acc, grade) => acc + grade, 0);
//     return total / grades.length;
// }
// };
// let student3 = {
//     name: "Charlie",
//     age: 21,
//     grades: [90,88,92],
//     calculateAverage(grades) {
//     let total = grades.reduce((acc, grade) => acc + grade, 0);
//     return total / grades.length;
// }
// };
// console.log(student1.calculateAverage(student1.grades)); // Output: 52
// console.log(student2.calculateAverage(student2.grades)); // Output: 77.66666666666667
// console.log(student3.calculateAverage(student3.grades)); // Output: 90

class user {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}

class Student extends user {
    #grades; //private property
    static count = 0; // poori class ko belonmgs karta hai ye variable

    constructor(name, age, grades) { //inherits from user class
        super(name, age);
        this.#grades = grades;
        Student.count += 1;
        
    }
    calculateAverage() {
        let total = this.#grades.reduce((acc, grade) => acc + grade, 0);
        return total / this.#grades.length;
    }
    calculateTotal(){
        let total = this.#grades.reduce((acc, grade) => acc + grade, 0); //incapsulation
        return total;
    }
    static compareStudent(student1,student2) { //static method belongs to class not to object
        if (student1.calculateTotal() > student2.calculateTotal()) {        
            console.log(`${student1.name}is winner`);
        } else if (student1.calculateTotal() < student2.calculateTotal()) {
            console.log(`${student2.name} is winner`);
        } else {
            console.log(`Both students have the same average.`);
        }
    }
}
class instructor extends user {
    constructor(name, age, subject) {
        super(name, age);
        this.subject = subject;
    }
    greet() { //overriding greet method polymorphism many forms of same method
        console.log(`hello i am instructor `);
    }

}


const instructor1 = new instructor("Dr. Smith", 45, "Mathematics");
console.log(instructor1);

const student1 = new Student("Alice", 20, [56,10,90]);
const student2 = new Student("Bob", 22, [70,85,78]);
const student3 = new Student("Charlie", 21, [90,88,92]);
// private property taaki outsite of the class access na kar paaye

console.log(student1.calculateAverage()); 
console.log(student2.calculateAverage());
console.log(student1.calculateTotal());
student1.greet();
instructor1.greet();



//campare
Student.compareStudent(student1,student2);
Student.compareStudent(student2,student1); // same ans aaegaa
console.log(Student.count); //3 students created
