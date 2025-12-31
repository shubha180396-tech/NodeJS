const { sum, z, multiply, sub } = require("./mathsCalculation/index");
const util = require("node:util");
console.log(util.types);
var a = 10,
  b = 10;
sum(a, b);
sub(a, b);
multiply(a, b);
console.log(z);
// console.log(global);
// console.log(this); //empty array
