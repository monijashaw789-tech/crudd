//function without retun type and without parameter..
//string can be in single,double,and back tick..

let a =90;
let b =45;
function add()
{   let res=a+b;
    console.log(`Addition is ${res}`);
}

add();

//function with return no para

function Addition()
{
    return a+b;
}

let ress=Addition();
console.log(ress);

//function with return with para

function addd(x,y)
{
    return x+y;
}

let re=addd(45,34)
console.log(re);

//function without return with para

function ade(g,h)
{
    return g+h;
}

console.log(add(8,7));