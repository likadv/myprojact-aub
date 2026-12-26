const { useDeferredValue } = require("react");

var a;
var b;
var c;

a = 100;
b = 200;
c = useDeferredValue;
c = a + b;

console.log("The sum of a and b is: " + c);
