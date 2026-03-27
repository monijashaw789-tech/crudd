//function which is passed as a argument to high order function it is callback function
function BMS(callopen,callsearch,callseat,callbook)
{
open()
search()
seat()
book()
}

function search()
{
    console.log("Search the movie")
}

function open()
{
    console.log("opne book my show app")
}

function seat()
{
    console.log("search for the seat")
}

function book()
{
    console.log("book the ticket")
}

BMS(open,search,seat,book)