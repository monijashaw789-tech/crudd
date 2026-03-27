const { captureOwnerStack } = require("react");

console.log(a) //variable hoisting....can be called before initialized called as hoisting
//During runtime jse move variable declaration before its called is called variable hoisting one declaration move not its value
var a; //var is depricated because it is redeclared
//only var can be hoisted but let and const are hoisted but in tdz...default var is undefined
  

add();//before declaration function called as js engine during runtime move declaration of function before its scope,,
//only arrow function and expression function are not hoisted but hoisted in temporal dead zhone.....as expre and arrow used let and const and it is present in tdz so not

function add()
{
    let a = 89
    console.log(a);
}

let/const used before declaration error
var give undefined
arrowfunction,function expression give type error;
function declaration give result

call stack
Global Execution Context...
Memory segment\...a..all variable,funciton get memory.................var and function declaration present Here
temporal dead zhone===let and const,arrow function,function expression present here...so not hoisting
code segment  code execute


// execution og js program

// 1..call stack/stack segment--gce get stored when program start gce create d and enter in call stack
// 2..Memory segment--memory allocate for var and function
// 3.code segment--code executed
// GCE---Global execution context..
// sequentially and top to bottom executed in js..

// for  java memory allocate and retrieve..during run time

// in js memory allocate first to every variable in memory segment and function in memory segment of gce..
// before execution

// 1.Allocate memory---------memory segment
// 2.Execute code line by line in code -------------code segment
// segment

// for function call in code segment seprate global execution context in call stack... 

// All program and function GCE created and pushed  in call stack..and  after execution control come out of program and gce deleted from call stack..and control go back to javascript engine..

// when javascriptengin enter the program GCE created...

// when we call the function the gec is created for function  in call stack
//js is line by line ,case sensitive java script engine run js program discovered by brenden eich 

// =================================

// variable hoisting--during rutime js engine will move varialble declareation to top of variable call ....as all var and fun gets memory in memory segment...
// all variable declared with variable var are hoisted and for var it is undefined..

// console.log(A);//should be error but it is undefined

// var a= 23;
//variable and function hoisting
// =============================

// for variable let/const memory allocate to temporal dead zhone TDZ...and let/const is hoisted but hoisted in temporal dead zone..that's why not accessed default value before assign value give error 

// all normal function/function declaration/named function before call get to top by js engine called function hoisting  is possible

// expressionfunction,arrow function,IIFE are not hoisted because memory allocate in TDZ...as let/const can used in modern js ..it gives type error
// var support hoisting but not let/const as it is used in modern js..


// during execution variable and function are moved to top of variable/function scope....is called hoisting...run


