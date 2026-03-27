//object creation using key value pair

let Student = {            //comma and :(colon) is necessary here it is direct object so give value here directly
    stuname:"monija",
    age:78,
    roll:89,
    study: function() {
        console.log(Student.stuname,"studies");
    },
    sleep: function() {
        console.log("student sleep");
    }
}

console.log(Student.stuname)      //access by var name
console.log(Student.age)
console.log(Student.roll)
Student.sleep()
Student.study()

//using class create object

class Student1 {
    sname="monija";             //no const let create object and function no return type
    sage = 90;

    study()
    {
        console.log("student study");
    }
}

const s = new Student1();        //object created
console.log(s.sname)
console.log(s.sage)
s.study();

// orientation--approach..
// object--real world entity(existence) entity.
// object orientaion--way of approach to object..full glass of water looking towards it is different for everyone


// class is blueprint--collection of object..
// not real..
// real,furniture....chair,tool..real...animal not real but cat,cow are real

// object is real world entity which exist..
// cat,chair
//in interview give example of student,professor,employee not animal

console.log("====================================================================================================")

let Employee = {
    empid:1,
    empname:"monija",
    empage:45,
    empcity:"amravati",

    work: function() {
        console.log("Employee is working");
    },

    sleep: function() {
        console.log("Employee is sleeping")
    }
}

console.log(Employee.empid)
console.log(Employee.empname)
Employee.sleep();
Employee.work();


class Studentt{
       id = 12
       name ="monija"

       study()
       {
        console.log("study");
       }

       work()
       {
        console.log("Work")
       }
}

const n = new Studentt();
n.id=45
n.name="lija"
n.work();
n.study();
console.log(n.id);
console.log(n.name)


let Monija={
    id:56,
    name:"monija",

    studey:function()
    {
        console.log("hi")
    }

}


Monija.studey();
console.log(Monija.id)
console.log(Monija.name)


class School
{
    id
    name

    work()
    {
        console.log("work")
    }
}

let r = new School()
r.id=4;
r.name="monija"
console.log(r.id)
console.log(r.name)
r.work()