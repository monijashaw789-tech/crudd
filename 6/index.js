//function wthout parameter and without return type
function addd()
{
    let a=34;
    let b=89;
    let c= a+b;
    console.log(`addition of two number is ${c}`);
}
addd();

//function with parameter and no return type
function add(a,b)
{
       console.log(a+b);
}
add(3,4);

//function with parameter and with return type
function add(a,f,s)
{
    return a+f+s;
}

let res=add(3,3,2)
console.log("addition is ",res);

//function without parameter and with return type
function add()
{
    let a=90;
    let b =43;
    return a+b;
}
let ress=add()
console.log(res);

//reverse a string

let a="madamrt";
let b="";
let i=0;
for(i=0;i<5;i++)
{
let c = a.charAt(i);
b=b+c;
}
console.log(b);
if(a==b)
{
    console.log("palindrome");
}else
{
    console.log("not a palindrome");
}

console.log("--------------------------------------------------")

let ay =[4,5,6,7]
console.log(ay.length)
console.log(ay instanceof Array)
let r=""
for(let i=0;i<ay.length;i++)
{
       r=r+ay
}
console.log(r)