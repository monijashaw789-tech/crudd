class Employee{
    constructor(eid,ename,esalary)
    {
        this.eid=eid
        this.ename = ename
        this.esalary = esalary
    }

     Worker()
    {
        console.log("Employee is working")
    }

    display()
    {
        console.log(this.eid,this.ename,this.esalary)
    }
}

class Developer extends Employee
{
    worker()
    {
        console.log("Developer is working")
    }
}

class Tester extends Employee
{  
    constructor()
    {
        super(1,"monija",554354)      
        //you can give value or add more field in object declaration you can provide valeu
    }
    
    
    worker()
    {
        console.log("Tester is working")
    }

    dis()
    {
        console.log("specialized method of tester")
    }
}
let r = new Tester(1,"monija",3456)
r.worker()
r.display()
r.dis()
