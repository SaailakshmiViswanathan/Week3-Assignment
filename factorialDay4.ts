
//1. Write a function named `factorial` that accepts an argument `n`, 
// which is a non-negative integer, and returns its factorial.
function factorial(n:number)
{

//2. Include a check to ensure that the factorial is not computed for negative numbers.
//  If a negative number is passed, the function should throw an error.
if(n<0){
throw new Error("Negative numbers are not allowed")
}

//3. Use a loop to compute the factorial. Initialize a result variable and multiply it by each integer from 2 up to `n`.
let result =1;
for(let i=2; i<=n; i++)
{
    result = result * i;
}
return result
}

//4. Include example calls to the `factorial` function with different integers to demonstrate the function’s functionality.
//  Include at least one example where an error is thrown due to a negative input.
console.log(factorial(8))
console.log(factorial(3));
console.log(factorial(-5))