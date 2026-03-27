var a = 10;
console.log(a);

var a=89;
//var can be reassigned and redeclared
console.log(a);

function add()
{
    var aa=90;
    console.log(aa);
}

add();

//console.log(aa);//not possible aa is function scope

let aa =90
console.log(aa)


aa=87;
//let can be redeclared
console.log(aa)

{
    let g=54;
    console.log(g);

}
//console.log(g);   not possible to access outside block..let g

const r =78;
console.log(r);

{
    const e =78;
    console.log(e);
}

//console.log(e);  not possible to access outside block  const is a block scope

document.writeln("hi");
document.write("<h3>Hi</h3>")
document.writeln("<br>");
document.write(5+"h"+65+"ji")

console.log("monija",r)

//let is a block scope outside destroy..
// {  } within curly bracket..
// it is reassign but not redeclared
// ===========================
// var is function scope...inside function only..]
// var can be reassigned and redeclared and its function access only
// ===========================================================
// const is block scope not redeclared and no reassign
//js is looosely/dynamically typed typed and case sensitive language no semicolon

