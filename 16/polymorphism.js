class poly
{
    work()
    {
        console.log("worker is doing job")
    }

    work(a)
    {
        console.log("we are playing game",a)
    }
}

let r = new poly()
r.work()
r.work(43)  //not possible compiletime polymorphism as oveloding not possible funciton are immutable in js

class over extends poly
{
    work(a)
    {
        console.log("i am changing the body",a)
    }
}

let d=new over()
d.work(45)
//Encapsulation---wrapping of data member and method into a single unit for security and used private variable and getter and setter
//polymorphism is for flexibiltiy  one method different behaviour overloading not possible as method are immutable
//inheritance for reusabiltiy one class acquire properties from another class
//abstractin hiding implementation details and showing only the functionality..