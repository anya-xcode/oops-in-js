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
            console.log(`${student1.name} is winner`);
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




// lab oops 
class Employee {
    constructor(name,age,department){
        this.name=name;
        this.age=age;
        this.department=department;

    }
    introduce(){
        console.log(`hi, i am ${this.department} department`)
    }
}

class regularEmployee extends Employee{
    #salary;
    #performence;
    static count = 0;
    constructor(name,age,department,salary,performence){
        super(name,age,department)
        this.#salary=salary
        this.#performence=performence
        regularEmployee.count += 1;

    }
    getSalary(){
        return this.#salary
    }
    getPerformence(){
        return this.#performence
    }
    giveRaise(amount){ //setter method
        if(amount<=0){
            console.log('invalid amount');
            return
        }
        this.#salary+=amount;
        console.log("salary updated")
        return 
    }
    get details(){ //getter method
        return `Name:${this.name}- age:${this.age} -department : ${this.department} - salary ${this.#salary}`
    }
    static comparePerformance(emp1, emp2) {
        if (emp1.getPerformence() > emp2.getPerformence()) {
            return `${emp1.name} has better performance (${emp1.getPerformence()} vs ${emp2.getPerformence()})`;
        } else if (emp1.getPerformence() < emp2.getPerformence()) {
            return `${emp2.name} has better performance (${emp2.getPerformence()} vs ${emp1.getPerformence()})`;
        } else {
            return `Both have equal performance (${emp1.getPerformence()})`;
        }
    }
}

class manager extends Employee{
    constructor(name,age,department,teamSize){
        super (name,age,department)
        this.teamSize=teamSize
    }
    introduce(){ //overriding introduce method
        console.log(`hi, i am manager of ${this.teamSize} members`)
    }
}

const emp1=new regularEmployee("john",30,"IT",50000,90)
const emp2=new regularEmployee("emma",28,"Finance",60000,95)
const mgr1=new manager("sara",40,"HR",10)
mgr1.introduce()
emp1.introduce()

class CompanySystem{
    constructor(){
        this.employees=[]
    }
    addEmployee(employee){
        this.employees.push(employee)
    }
    listEmployees(){
        this.employees.forEach((emp)=>{
            console.log(`name-${emp.name } -department- ${emp.department}`)
        })
    }
    gethighestSalaryEmployee(){
       const req_emp= this.employees.filter((e)=>e instanceof regularEmployee)
       if(req_emp.length ==0){
        return null
       }

       let maxsalemp = req_emp[0];
       for (let i=1;i<req_emp.length;i++){
        if(req_emp[i].getSalary() > maxsalemp.getSalary()){
            maxsalemp = req_emp[i];

        }
       }
       return maxsalemp;
    }
    getTopPerformers(minScore) {
        const topPerformers = this.employees
            .filter(e => e instanceof regularEmployee && e.getPerformence() >= minScore)
            .map(e => `${e.name}: ${e.getPerformence()}`);
        return topPerformers.length > 0 ? topPerformers : "No employees meet the criteria";
    }
}

const e1 = new regularEmployee("Alice", 28, "IT", 60000, 85);
const e2 = new regularEmployee("Bob", 32, "Finance", 55000, 78);
const e3 = new regularEmployee("Charlie", 25, "HR", 48000, 92);
const e4 = new regularEmployee("Daisy", 30, "Marketing", 52000, 65);

const m2 = new manager("Edward", 45, "IT", 12);

const company = new CompanySystem();
company.addEmployee(e1);
company.addEmployee(e2);
company.addEmployee(e3);
company.addEmployee(e4);
company.addEmployee(m2);

company.listEmployees();
e1.introduce();
m2.introduce();

console.log("\n--- Encapsulation Test (should fail) ---");
e1.salary = 999999;
console.log("Attempted external change:", e1.salary);
console.log("Actual salary:", e1.getSalary());

console.log("\n--- Employee Details ---");
console.log(e3.details);

console.log("\nTotal Regular Employees:", regularEmployee.count);
console.log("\n--- Compare Performance ---");
console.log(regularEmployee.comparePerformance(e1, e3));

console.log("\n--- Company List ---");
company.listEmployees();

console.log("\n--- Highest Salary Employee ---");
const highestSalary = company.gethighestSalaryEmployee();
if (highestSalary) {
    console.log(highestSalary.details);
}

console.log("\n--- Top Performers (score ≥ 80) ---");
console.log(company.getTopPerformers(80));
