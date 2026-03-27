//dynamically typed runtime memory allocate variable type can be change
// whatever value assign to var for that var memory allocate at runtime so memory wastage.
//data type are number,string,boolean

let age=34;
console.log(typeof age);//number

let name="gamana";
console.log(typeof name);//string

console.log(typeod `age`);//string in backtick
console.log(typeof 'age');//single quote string
console.log(typeof 9.0);//number in js no float int only number
console.log(typeof false);//boolean

let a;
console.log(a);//undefined without initalize call
console.log(typeof a)//undefined type is undefined

let b=null;
console.log(b);//null
console.log(typeof b);//object  when don't know value later assigned so object

//loosely typed--type corecion//type of var change as memory at runtime

let c=9;//number
c="three"; //string
console.log(c);

//complex
//array
let arr=[1,2,3]
console.log(arr);//full array print
console.log(arr[1]);

//object -key:value
let person = {
    name: "mona",
    age:34,
};

console.log(person)
console.log(person.name,Object.values(person),Object.keys(value));

//function

function fname() {
    let name="mona";
    let greet="lija is ${name} sister";//template literal...ES6/EcmaSCRIPT OR JAVASCRIPT
    console.log(greet);
}
fname();  //function call

// a data type show a what type of vaue the variable hold....

// let a =34;
// number type of data will be stored in let..


// javascript known s dynamically typed programming language it take space as much data type is there like let a =34;
// it take 34 for 2 byte only.
// no memory wastage dynamic types not strictly
// no semicolon 

// why js is dynamic type
// whatever value assign to var for that var memory allocate at runtime so memory NOT wastage.

// js is also called as loosely type programming language?
// let a=65;
// a="state";
// datatype of varia change once it assigned..because it allocate during runtime
// type Corison/loosely type above definition.....


// Types of Data in  Js..
// 1..primitive/immutable ----let a=90;a=78 both diff add
// number,string-->" ",' ',` ` and Boolean...string can be declared in single quote,double quote or backtick
// undefined---let a;NO ASSSIGNED VA;LUE AND USED
// console.log(a)..
// not give value only assigned and print then it is UNdefined..
// null==when you are not sure about data then you can assign null...null is zero..
// nan==not a number...
// 8/u==>not a number matemetic operation on a string
// ++y-->not a nuber string me no maths..
// infint--positive/negative number/0--it is -infinity and +infinity..
// 0/0--undefined


// 2.complex and reference datatype

// Array..
// Object
// function..

// String is not a class it is primitive datatype

// type of undefined is undefined
// type of null is object\\

// Template litreral i.e{ backtic and ${
// G} invented in ES6 i.e ECMAScript also called as javasscript,rest operator/spread operator,array destruction,arrow function




