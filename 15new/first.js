class Employee 
{
    constructor (eid,ename,esalary,erole)
    {
        this.eid=eid
        this.ename=ename
        this.esalary=esalary
        this.erole=erole
    }
     Worker()                      //here no need of function keyword and in programming of oop it is method otherwise function 
    {
          console.log("Employee is working")
    }

    project()
    {
        console.log("employee do project")
        

    }
    display()
    {
        console.log(this.eid,this.ename,this.esalary,this.esalary)
    }
}

const e1 = new Employee(100,"minija",23000,"dev")
e1.Worker()
e1.project()
e1.display()

const e2 = new Employee(112,"lija",3455,"test")
e2.Worker()
e2.project()
e2.display()

// constructor is a special method which get called during creation of object and has different name than class name..used to initialize the field in class

// //here no need of function keyword and in programming of js function are method and in js script it is function
    
// js is dynamically/loosely typed typed programming language...

// oop is used to solve real world problem,,for code reuse,dynamic interraciton,organize code in object..

// inheritance property means it sname,age,height...identity...

// inherited method----method which are inherited ans used as it is..

// overrident---child take property from parent and change implementation..

// overriding--parent
// overriden--child

// specialized method--which is not in parent class but present in child class..
// degree...

// types of inheritance..

// 1..single inheritance---one parent one child
// 2..Multilevel inheritance--a class which inherit from multilevel parent

// 3..hierarchical ---one parent multiple children

// 4..multiple---multiple parent and one child not possible...(Ambiguity/diamond shape problem)..it is overcome by prototyping..

// 5..hybrid--combination of any two or more inheriances..







