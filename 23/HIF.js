// High Order Function:

// A function is said to be in high order function..if it satify any one condition..

// 1.function takes another function as argument

// 2.return another function as output

// function which take another function as an argument is a HOF and function which is called is callback function

//build in jigh order function are map,filter,reduce,for each...
//closure is related to high order function second type....it return..
//closure is created when a function remeber variable of its lexical scope even after the lexical scope is exited
//it is more powerful topic in javascript

//In notepad question practice and hof
function add(calldisplay)                         //here this function does not do anything by himself just call another function inside it that another function contains everything body
{
    display()
}

function display()
{   let a=10
    let b=20
    console.log("addition is: ",a+b);
}

add(display)

//HOF
function order(callprepare, calldeliver) {
  console.log("Ordered Coffee");
  callprepare();
  calldeliver();
  callprepare();
  calldeliver();
}



//Callback function
function prepare() {
  console.log("Preparing Coffee");
}


function deliver() {
  console.log("Coffee delivered");
}
order(prepare, deliver);
git add .
git commit -m "Update message"
git push