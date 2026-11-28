// console.log(arguments);
// console.log(require("module").wrapper);

// modules.exports :
const C = require("./test-module-1");
const Calculator1 = new C();
console.log(Calculator1.add(2, 5));
// exports
// const calc = require("./test-module-2");
const { add, multiply, divide } = require("./test-module-2");
console.log(add(2, 5));
console.log(multiply(2, 5));
console.log(divide(2, 5));

// caching
require("./test-modules-3")();
require("./test-modules-3")();
require("./test-modules-3")();
