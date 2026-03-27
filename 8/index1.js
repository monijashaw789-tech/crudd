function spreadrest(...a)
{
    let total=0
    for(let i of a)
    {
        total+=i;
        console.log(total)
    }

    if(a.length==1)
    {
        console.log("one argumment")
    }

    
}

spreadrest(45,33)
spreadrest(1,2,3,4)
spreadrest(67)