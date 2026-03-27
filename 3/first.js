 function message()
        {
            alert("Hi whatsapp")
            document.writeln("My name is monija")        
            document.write("<BR>")
        }
document.writeln("My name is monija<br>")      //this code will not shown in html file because in html only on message code execute use of defer
//so write script in last only...if upper then not possible to write document.write  it   is possible but js will first execute
//jb tk js sikh rhe script last me likho

console.log("Hii");
document.writeln("hi <br>")
document.write("BYE")

const name="abhi";
let grade=8;
let semester=3;
console.log("The student "+name+" secured "+grade+" grade in "+semester+" semester");
//string and number are seprated by comma or +

console.log(`The student ${name} is secured ${grade} in his ${semester}`);

console.log(`The student ${name} is so smart the backtick reserved spaces as in it it is string formatting`)
//backticks ``string formating or template literal

// 1

let aa= 12;

let b = 8;

console.log(aa + b);



// 2

console.log(17 % 5);//2 gives remainder below number



// 3

let xx = 8;

console.log(xx ** 3);//exponential power



// 4

let count = 10;

count++;

console.log(count);//11



// 5

let score = 20;

score--;

console.log(score);//19



// 6

let num = 15;

num += 10;

console.log(num);//shorthand assignment opetrator



// 7

let value = 50;

value -= 20;

console.log(value);//30



// 8

let price = 25;

price *= 4;

console.log(price);//100



// 9

let total = 100;

total /= 5;

console.log(total);//20



// 10

let number = 29;

number %= 6;

console.log(number);//5



// 11

console.log(10 == "10");//compare only value...no data type....here one is number and other is string



// 12

console.log(10 === "10");//strictly equal to compare both value and dataytpe



// 13

console.log(15 > 8);//true



// 14

console.log(7 <= 7);//true



// 15

console.log(20 != 25);//////true



// 16

let n1 = 10;

console.log(n1 > 5 && n1 < 15);// true && true is true



// 17

let n2 = 60;

console.log(n2 < 10 || n2 > 50);//false || true result is true



// 18

console.log(!true);//false



// 19

let age = 30;

console.log(age >= 18 && age <= 60);//true&&true ans true



// 20

let marks = 75;

console.log(marks > 50 && marks < 100);//true



// 21

let num1 = 4;

console.log(num1 % 2 === 0 ? "Even" : "Odd");//even



// 22

let voterAge = 19;

console.log(voterAge >= 18 ? "Eligible" : "Not Eligible");

let a =90;
console.log(a>0 ? "positive" : "negative");

// 23

let examMarks = 40;

console.log(examMarks >= 35 ? "Pass" : "Fail");



// 24

let pp = 10;

let qq = 20;

console.log(pp > qq ? pp : qq);//pp



// 25

let checkNum = -5;

console.log(checkNum >= 0 ? "Positive" : "Negative");



// 26

let str = "Hello";

console.log(typeof str);//gave datatype string



// 27

let flag = true;

console.log(typeof flag);//boolean

console.log(typeof(3));//integer no float concept in js  its a number
console.log(typeof("d"));//string  no character concept in js...
console.log(typeof(tue))//bloolean in small true always



// 28

let arr = [1, 2, 3];

console.log(arr instanceof Array);//tell is object is a instance of class or not



// 29

function Person(name) {

  this.name = name;

}

let person1 = new Person("John");

console.log(person1 instanceof Person);



// 30

console.log(typeof null);//object

let agee=34;

let res=(age>18)?"Eligible" : "not eligible";

//in javascript only,string number and boolean


console.log([] == ![]);//if nothing in array it is true result is true



// 32

console.log(![]);//false



// 33

console.log([] == 0);//true value is 1 so false



// 34

console.log([1] == 1);//true



// 35

console.log([1,2] == "1,2");//true == compare only values not data types



// 36

console.log({} == {});//true



// 37

console.log([] == []);//true



// 38

console.log(0.1 + 0.2 == 0.3);//false result is 0.333333



// 39

console.log(0.1 + 0.2);//0.3333



// 40

console.log(1 < 2 < 3);//t<3 true



// 41

console.log(3 > 2 > 1);//1>1 false



// 42

console.log(null > 0);//null is zero

console.log(null == 0);

console.log(null >= 0);



// 43

console.log(undefined > 0);

console.log(undefined == 0);



// 44

console.log(typeof null);//object



// 45

console.log("5" * "2");//52



// 46

console.log("5" * "two");//5two



// 47

console.log(+"");



// 48

console.log("" - 1);



// 49

let qa = [1,2,3];

console.log(a + 1);



// 50

console.log(true == "1");



// 51

console.log(false == "0");



// 52

console.log(Boolean("0"));



// 53

console.log(Boolean(0));



// 54

console.log(1 && 2 && 3);



// 55

console.log(1 || 2 || 3);



// 56

console.log(0 && 2);



// 57

console.log(0 || 2);



// 58

let x = 5;

let y = x += 3;

console.log(y);



// 59

let p = 10;

console.log(p = p++);



// 60

let q = 10;

console.log(q++ + q++);