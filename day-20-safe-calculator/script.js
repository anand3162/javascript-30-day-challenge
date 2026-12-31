/*
  Day 20: Safe Calculator
  Practice: try/catch/finally, throw, custom errors (ValidationError),
  and defensive functions that return null instead of crashing.
*/

class ValidationError extends Error {}

function safeDivide(a,b) {
    try {
        if (b === 0){
            throw new ValidationError ("Cant divide by 0");
        }
    return a/b;
    } catch(error){
        console.log (error.message);
        return null;
        }
}

function safeSquareRoot(n) {
    try {
        if (n < 0){
            throw new ValidationError ("You should enter a positive number");
        }
    return Math.sqrt(n);
    } catch(error){
        console.log (error.message);
        return null;
        }
}

function parseNumberSafely(text) {
    try {
        const num = Number(text);
        if (Number.isNaN(num)){
            throw new ValidationError ("You should enter valid number");
        }
    return num;
    } catch(error){
        console.log (error.message);
        return null;
        }
}

function calculate(operation, a, b){
    if (operation === "sqrt"){
        console.log(safeSquareRoot(a));
    }
    else if (operation === "divide"){
        console.log(safeDivide(a,b))
    }
    else {
        console.log ("Enter either 'divide' or 'sqrt' as operation name.")
    }
}


console.log (parseNumberSafely("40"));
console.log (parseNumberSafely("hello"));
console.log("\n");

calculate("sqrt", 144);       
calculate("sqrt", -4);        
calculate("divide", 6, 2);   
calculate("divide", 6, 0);    
calculate("power", 2, 3); 