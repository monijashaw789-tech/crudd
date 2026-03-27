//for each loop
// for esch loop no need to initialize,condition r..or increment
// automatic tale first index as zero and go upto end of loop..

// loop used to iteratre throught the element

let fruits = ["apple","banana","chickoo"]//array
fruits.forEach(fruit=>console.log(fruit))

console.log(fruits)

let n = [7,5,9,8]
n.forEach(m=>console.log(m*2))//modify same array

//to store in new array of multiply by 2..
let double=[]
n.forEach(o=>double.push(o*2))
console.log(double)

//sorting will be apply for smaller number no far number

let nm = [67,34,99,78]
nm.sort((a,b)=>a-b)//ascending order  b-a descending order
console.log(nm)

let nim = [8,6,9]
let squre = nim.map(nim=>nim*nim)//new array using map function
console.log(squre)//output = 6,8,9

//map,filter,reduce are high order function called as stream api in java..

//filter.....gives specific filter data
let num = [4,9,8,7,6,5]
let seven = num.filter(num=>num%2===0)
console.log(seven)

//map for every element  operation in for each
let numm = [8,9,5]
let sq = num.map(num=>num*num)
console.log(sq)

//reduce  will reduce every ele to one value

let n1 = [8,6,8,9,7,6]
let tot = n1.reduce((n1,sum)=>sum+n1,0)
console.log(tot);

//concat....................multiple values in one variable is array
let a = [8,6,8,9]
let b = [6,8,9,]
let c = b.concat(a);
console.log(c)//add

//join join method used to join element inside an array and concat will add two array..

let movie = ["apple","banaa","grapes"]
let z = movie.join(" - ")
console.log(z)


//array destructing...................stored multiple values in multiple variable from array is js6 feature
//js6 new feature template literal,arrow function,spread operator,array destruction used in api,json,restapi

let f = [6,9,8,7,6]
let[g,k,j,h]=f;
console.log(g)
console.log(k)
console.log(j)
console.log(h)

console.log("-----------------------------------------")
let t=[9,7,5,8,3,5]
t.forEach(m=>console.log(t))

//t.map(m=>)
