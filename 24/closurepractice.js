function outer()
{
    let count=0
    a=90
  return  function inner()
    {
        count++   
        console.log(count)
        
       
    }
}

let r = outer() //return function  it return so in another variable
console.log(r) //return function as in return function is given
r()// return 1 remeber lexical scope value evern after execute it is closure..
r() //return 2 as function is called like that inner function should be called  it does not return so in function called
//matlab inner funcxtion ko call kiya to execute hoga bina parent k...isko closure bolte