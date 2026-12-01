function sub(a, b){
    return a-b;
}

const ans = sub(10, 5);
console.log(ans);

function multiply(a, b) {
    return a * b;
}

console.log(multiply(5, 4));


function divide(a, b) {
    if (b === 0) {
        return "Cannot divide by zero";
    }

    return a / b;
}

console.log(divide(20, 5));