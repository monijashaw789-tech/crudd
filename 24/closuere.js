function bank(balancee)
{
    let balance=balancee
  return  
  {
    deposit: function (amount)
    {
        balance+=amount
        console.log(`deposited amount ${amount} and balance is ${balance} `)
    },
       withdraw: function (amount)
    {
        if(amount>balance)
        {
            balance-=amount
            console.log(`withdraw amount ${amount} and balance is ${balance}`)
        }else{
            console.log("insuffiecient fund")
        }
    }
}
}
let r = bank(8900)
console.log(r)

deposit(200)
withdraw(200)