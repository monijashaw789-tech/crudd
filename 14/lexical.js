//Lexical scope definition: it can access function and variable presenet in own scope as well as parent scope..
let a =90 //global 
function outer()
{
    let b=20//local
    function inner()
    {
    
        if(true)
        {  //block scope
            let c =90
            console.log(a)
            console.log(b)
            console.log(c)
        }
    }
    inner()
}
outer()

// lexical environment = own scope+lexical cope...(Scope chaining)..
// own block--parent block---global block

// it can access function and variable presenet in own scope as well as parent scope..

// from inner to outer can acces..upto object class...(parent class)
// Environment variables,,
// scope of variable..
// global--anywhere in program
// local--inside a function
// block--inside in block(if else,)

// real time example---celebraty(Global scope world know)...,we(local scope only family and relative),introvert(only our family know)

let df= 78
function outer()
{
    let r = "rani"
    

    function inner()
    {   if(true)
{        let g ="lija"
        console.log(g)
        console.log(r)
       console.log(df)
}
    }
    inner()
}
outer()

console.log(d)