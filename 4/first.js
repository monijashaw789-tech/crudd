function add()
{
    let a=90;
    let b=88;
    const res=a+b;
    console.log(`sum of two number is ${res}`);//template literal..
}

add();
// console.log(res); will not work local variable so

function square()
{
    let a =45;
    const square=a*a;
    console.log(`square is ${square}`);
}

square();

function largest()
{
    let a =42;
    let b=467;
    let c=90;
    let largest=(a>b)?a:(b>c)?b:(c>a)?c:a;
    console.log(largest);
}

largest();

// if array ==array then it check ref as both are different add so false
// strict equal to compare data type and value
// [ ]===[ ] false  ref are different
//  [ ]==[ ] false ref compare..compare value only
// type of give data type
// type of typ of 1 ////////////////////////////////////////////////////////////////
// type of number
// string..is output
// null*5==0*5=0 null=0;;
// "5"+  +"5"--> "5 "+ 5=55
// as + or  convert to number
// concatenate..
// "5"-- (--"5")==>both will become number so 5+5=10
// " " empty string is zero..
// + " "==>0
// + true=1
// +false=0

// nan = =not a number
// +"9"= is number or -"9"
// +"i" nan..

// [ ] +1==" " +1 ==1
// [1] + 1 == "1" +1 ==11
// [1,2] -1 ==>"12" - 1==>not a number

// 7>9>9==true means 1
// 0/8==0..
// 1/0-->infinity
// -3/0--   -infinity.
// 0/0==>not a number in js undefined


// 5&&10&&0&&20--> 5 and 10 are not true cause not same  so false && false 0 and 20 not compare so f && f is false i.e 0..
// odd are  false and even are true..

// "4"**3 not a perform so not a number..

// a++ +a=3
//  a is 2 the 2+1=3 a is 1 first..

// string is not a class..in js..

// instance check whether object belong to class or not.

// what is ternary operator it works on three operands .........
// condition expression1 expression2..

// = assign
// == check values
// ===check data types and value..strict
// =================================

// A function is a set of instruction include inside a block in order to perform a specific task..

// function functionname(parameter)
// { 
// //body
// }

// function declaration..
// //call the function
//  by function name

// javascript enginie is responsible for executing js code give control to function it will execute from top to bottom..
// ============================

// function square()
// {
// let a=34;
// const square=a*a;
// console.log(` square of ${num} is ${num} `);









 


