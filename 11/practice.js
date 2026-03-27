let list=[4,5,6,7,8,3]

list.forEach(w=>console.log(w))   //w is a new variable 

list.forEach(w=>console.log(w*2))

list1=[]
list.forEach(w=>list1.push(w*2))
console.log(list1)

list1.sort((a,b)=>a-b)  //ascending
console.log(list1)

list1.sort((a,b)=>b-a) //descending
console.log(list1)

let neww= list1.map(a=>a*2) //new array
console.log(neww)

let r=list1.filter(a=>a%2==0)
console.log(r)

let g=list1.reduce((n,sum)=>sum+n,0)
console.log(g)

let o=[4,3,2,2]
let y=[3,4,5,6]
let con=o.concat(y)
console.log(con)

let f = con.join("*")
console.log(f)

let h=[3,4,5,6,7,6]
let [b,v,c,x,z,e]=h
console.log(b)

a=[3,4,5,4,5,6,76]
a.push(33)
a.pop()
a.unshift(99)
a.shift()
a.length
a.includes(89)
//a.instanceof Array
a.indexOf(78)
a.splice(2,3,34,34,34)
let gg= a.slice(3,6)
gg.sort()
gg.reverse()