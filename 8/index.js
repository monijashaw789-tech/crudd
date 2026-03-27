//function overloading not possible in javascript or jscript(jquery)

function add()
{
    let a =54;
    let b =34;
    console.log(a+b);
}
add();


function add(a,b)
{
    console.log(a+b)
}
add(6,7)

//previous two are nan and last one gives output it overwrite previous object as it create a immutable object ..
//all function are immutable and are object..
//one function one memory..
//after garbage collected..
//new feature of js6.........template literal-back tick,arrow function,spread function/rest function...

function add(a,b,c)
{
    console.log(a+b+c);
}
add(6,7,8);

//for in is for object and for of is for arrays

//vararg=spread/rest operaotr------this function can take multiple argument..

function sum(...number)                //..[] it is array from 0 to n
{
    let total=0;
    for(let i of number)                          //for array loop used of
    {
          total=total+i;
    }
    console.log(total);
}
sum();//0
sum(34,43)//77
sum(100)//100
//it can take any number of argument it is function overloading using spread/rest operator

// class SumExample {
//     // Varargs method                   //in java
//     static int sum(int... numbers) {
//         int total = 0;
//         for (int num : numbers) {
//             total += num;
//         }
//         return total;
//     }
//     public static void main(String[] args) {
//         System.out.println(sum(10, 20));        // 30
//         System.out.println(sum(10, 20, 30));    // 60
//         System.out.println(sum(1, 2, 3, 4));    // 10
//     }
// }

function sum(...a)
{
    if(a.length===0)
    {
        return 0;
    }else if(a.length===1)
    {
        return a[1];
    }else
        return "invalid argument";
}

sum();
sum(2);
