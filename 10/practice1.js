let a=[3,4,5]
console.log(a);

let b = new Array(3,4,5)
console.log(b)

console.log(b[2])

b.push("mon")
b.push("tue")
b.push("thu")
b.push("fri")

console.log(b)

b.pop()
b.pop()
b.pop()
b.pop()

console.log(b)

b.unshift(34)
b.unshift(45,66,44)
console.log(b)//add in front

b.shift()
b.shift()
console.log(b)//remove from front

let li =[1,2,3,4,5,6,7,8,89,56]
li.splice(1,3)// 1 to 3 deleted
console.log(li)

li.splice(1,4,987,45,67)//add in middle
console.log(li)

let r =[3,4,5,6,7,8]
let neww = r.slice(1,5)//one extra index
console.log(neww)

let nw=r.slice(-3)//from sublist give last 3
console.log(nw)

let are=[4,5,6,7,8,8]
console.log(are.indexOf(4))
console.log(are.includes(45))
console.log(are.sort())
console.log(are.sort().reverse())
console.log(are.reverse())


// All function in Arrays in JavaScript
// push(),pop(),unshift(),shift(),splice(),slice()
// indexOf(),includes(),sort(),sort().reverse()
// Total 10 function in array
