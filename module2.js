//in-built module
const os=require("os")
// above line imports the built-in 'os' module in Node.js, which provides operating system-related utility methods and properties
console.log(os.platform());
console.log(os.arch());
console.log(os.hostname());

const assert=require("assert");
assert(50>60, "Assertion failed: 50 is not greater than 60");
// above line uses the assert module to check if the condition 50 > 60 is true. Since this condition is false, it will throw an AssertionError, indicating that the assertion has failed.

