//Encapsulation in JavaScript..........

class Account {
    #balance            //private
     constructor(balance) {
        this.#balance = balance
     }
     desopsit(amount) {
        if(amount > 0) {
        this.#balance += amount
        console.log(`${amount} rs credited in your account. updated balance is ${this.#balance}`)
     } else {
        console.log("Invalid amount. Check once")
     }
    }
     withdraw(amount) {
        if(amount > this.#balance) {
           console.log("Insufficient balance")
        } else {
            this.#balance -= amount
            console.log(`${amount} rs debit from your account. Remaining balance is ${this.#balance}`)
        }
        
     }
     getBalance() {
         console.log(`Balance ${this.#balance}`)
     }
}


const ac1 = new Account(5000)
ac1.getBalance()
ac1.withdraw(4000)
ac1.desopsit(2000)
ac1.withdraw(7000)

//abstraction not possible in javascript no abstract class and method....means the abstract class have body but less code and child override it