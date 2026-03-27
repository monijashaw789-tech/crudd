//eligible to vote or not
//prompt default value is string
//for in is for object and for of is for array
//bom fro browser object model,maps
//dom for document object model..
//while is precondition statement and do while is post condition statement
//if get for each and for in paste here


let fruits = ["apple","banana","chickoo"]//array
fruits.forEach(fruit=>console.log(fruit))


let age = 30
if(age>=18)
{
    console.log("Eligible to vote");
    document.write("allowed<br>");
}
document.write("thank you<br>")



//Number is positive or negative

let num=-34
if(num>0)
{
    document.write("positive");
}else
{
    document.write("negative")
}
document.write("<br>")





//else if ladder

let marks = 56
if(marks>90)
{
    document.write("A Grade");
}else if(marks>=70&&marks<=90)
{
    document.write("B Grade");
}else
{
    document.write("c grade");
}
document.write("<br>")






//nested if

let mar=80

if(mar>=40)
{
    if(mar>=80)
    {
        document.write("Distinction")
    }else{
        document.write("pass")
    }
}
else{
    document.write("fail")
}
document.write("<br>")




//switch case...
let month = 7;

if ([3,4,5].includes(month)) {
console.log("Summer");
}
else if ([11,12,1,2].includes(month)) {
console.log("Winter");
}
else if ([6,7,8,9].includes(month)) {
console.log("Rainy");
}
else {
console.log("Invalid Month");
}

document.write("<br>")

let monthh = 7;



if (month == 3 || month == 4 || month == 5) {

    console.log("Summer");

}

else if (month == 11 || month == 12 || month == 1 || month == 2) {

    console.log("Winter");

}

else if (month == 6 || month == 7 || month == 8 || month == 9) {

    console.log("Rainy");

}

else {

    console.log("Invalid Month");

}


//switch case...........

function check(a)
{
    switch(a)
    {
        case 3,4,5:
            document.write("summer");
            break;
        case  11,12,1,2:
            document.write("Winter");
            break;
        case 6,7,8,9,10:
        document.write("rainy");
        break; 
        default:
            document.write("invalid");    
    }
}
check(3)

document.write("<br>")

//print first 10 natural number

for(i=0;i<=10;i++)
{
    document.write(i);
    document.write("<br>")

}
document.write("<br>")
//using while loop print first 10 number
let n = 1
while(n<=10)
{
    document.write(n)
    document.write("<br>")
    n++

}

//prompt do while in js user input take through prompt
let input

do{
    input = Number(prompt("enter pin"))

}while(input!==1234)
    document.write("pin generated")

//for of to print all element in the array

let arr =["apple","banana","chickoo"]
for(fruits of arr)
{
    document.write(fruits)
    document.write("<br>")
}
document.write("<br>")


//for loop

for(i=0;i<=5;i++)
{
    document.write(i)
    document.write("<BR>")
}

//break

for(i=0;i<5;i++)
{
    document.write(i)
    if(i==3)
    break
}

//continue

for(i=0;i<=10;i++)
{
    if(i==3)
    continue
    document.write(i)

}

console.log("============================================================================================")

let veg = [1,2,3,4,5]
veg.forEach(v => document.write(VTTCue))