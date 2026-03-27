//function declaration/named function hoisted

function square(num)
{
    console.log(num*num);
}
square(4);

//function expression
let squaree=function (num)
{
    console.log(num*num);
}
squaree(6);//call by variable name
//arrow function

let square2=(num)=>console.log(num*num);

square2(43);

let add =()=>console.log(3+4);
add();

//IIFE-->Imediately involked function expression or anonymous function no name

(function(num) {
    console.log(num*num);
    console.log(3+6);
})
(5);

(()=>console.log(4+4))
();//call by parenthesis
//-----------------------------------------------------------------------------------------------------------------------

let res1=(num)=>console.log(num);
console.log(res1(54));

let res2=()=>console.log("hii");
res2();

let exp=function(a)
{
    console.log("hellow");
}
exp(43)

(function(a)
{
    console.log("hi "+a);
})

(89);

let fg=()=>console.log("hi");
fg();