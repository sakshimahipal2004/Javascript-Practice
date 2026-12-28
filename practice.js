function sum (a,b)
{
    console.log(a+b);
}

function calculator(a,b,sumcallback)
{
    sumcallback(a,b);
}

calculator(1,2,sum);
//we always cll callback function without ().callback is one function passed to another 
//as an argument.