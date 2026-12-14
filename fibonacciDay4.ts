
//1. Implement a function named `fibonacci` that accepts an argument `n`, 
// which is a non-negative integer, and returns the nth Fibonacci number.
function fibonnaci(n:number)
{
if(n<0)
{
    throw new Error("Negative numbers are not accepted")
}
//2. Use a loop to compute the Fibonacci number. 
// Initialize two variables to store the first two Fibonacci numbers and update these iteratively up to `n`.
let a=0
let b=1
for (let i=2;i<=n;i++)
{
    let c=a+b;
    a=b;
    b=c
}
return b
}
// /3. Provide example calls to the `fibonacci` function with different integers to demonstrate the function’s functionality.
console.log(fibonnaci(4))
console.log(fibonnaci(5))
console.log(fibonnaci(10))
console.log(fibonnaci(-3))


