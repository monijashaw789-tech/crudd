let arr=["monija","lija","papa",3,4]
console.log(arr)//all array in horizontal print
// array is heterogeneous in js..
//collection of heterogenous element under a single variable name is called array
//object means collection of property and field more than one value


let arr2 = new Array(3,4,5)
console.log(arr2)
//using constrcutor array is a object...

console.log(arr2[1])
//index start from 0
// Array is sequence of heterogenous element..in js..
// js executed by js engine..

// in array homogenous collection of element..
//array is mutable

arr.push("RRR") //add at last
console.log(arr)
arr.pop() //last element remove
console.log(arr)
arr.unshift(89)//add at first
console.log(arr)
arr.shift()//remove first element
console.log(arr)
//shift and unshift to remove from first and add from first
//pop and push to remove and add from last

let number = [6,8,9,8,7]
// number.splice(start index,delete Count,Item,item)

number.splice(1,3)//from index 1 three element deleted
console.log(number)
number.splice(2,1,54,34)// from index 2 only that one element delete and 54 and 34 add after that
//using splice remove and add can be happended at middle
//orignal array modify
console.log(number)
//splice replace,remove,delete and modify original array in anywhere in array

let nu=[7,5,3,7,8]
let modify =nu.slice(2,4)//last will be -1
console.log(modify)//it create new array extract part of array from start index to last -1
let neg = nu.slice(-1)//only last elemet get
console.log(neg)//as create new array so


//if index not found give -1
//function chaining method with method..
//sort in asce default
//sort.reverse() in reverse order

let f =[6,3,8,9,5]
console.log(f.indexOf(8))//no element there so -1
console.log(f.includes(3))//true
console.log(f.sort())//ascending be default
console.log(f.sort().reverse())//in reverse order it is function chaining
console.log(f.length)

//Array method in js.mutable so many mmethod
//push,pop,unshift,shift,sort,reverse,splice,slice,includes,indexof,length...only in python len
