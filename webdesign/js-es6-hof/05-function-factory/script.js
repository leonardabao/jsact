// Starter examples (function output expectations are provided in README)

// Start coding here...
const makeMultiplier = factor => number => factor * number;

const double = makeMultiplier(2);
const result1 = double(5);

document.getElementById("multiplier_result").textContent = `double(5) = ${result1}`;

const makeGreeter = greeting => name => `${greeting}, ${name}!`;

const sayHi = makeGreeter("Hi");
const result2 = sayHi("Mia");

document.getElementById("greeting_result").textContent = result2;
