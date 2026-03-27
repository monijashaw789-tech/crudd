//High order function second type..
//function which returns another function as output it return function itself..
//function allocate memory when control enter the function and vanish function when control leave the function
//js is execute by js engine
//remeber control flow in java,js,python,

function x()
{
    a=20
   return function y()
    {
        console.log(a)
    }

}

let res = x()
console.log(res)
res()

//child function can remember the value of parent function even after parent function get destroyed it is called as closure possible in high order function second type
//closure is created when a function remeber variable of its lexical scope even after the lexical scope is exited
//it is more powerful topic in javascript
//few high order inbuild function map,filter,reduce,foreach because they are accepting arrow function as argument 
