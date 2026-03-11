var Myname="Manisha"
var Myname="ManishaRamidi"
console.log(Myname);

/*let sisname="Jhansi"
let sisname="JhansiRamidi"
console.log(sisname); */
// above line throws an error because let does not allow redeclaration of the same variable within the same scope, and trying to redeclare sisname results in a SyntaxError
let sisNname="Jhansi"
sisNname="JhansiRamidi"
console.log(sisNname);
// above line prints "JhansiRamidi" because let allows reassignment of the variable sisNname, so we can change its value from "Jhansi" to "JhansiRamidi" and console.log displays the updated value

/*const Momname="Roopa"
const Momname="RoopaRamidi"
console.log(Momname); */
// above line throws an error because const does not allow redeclaration or reassignment of the same variable within the same scope, and trying to redeclare or reassign Momname results in a SyntaxError

/*const Momname="Roopa"
Momname="RoopaRamidi"
console.log(Momname); */
// above line throws an error because const does not allow reassignment of the variable Momname, so trying to change its value from "Roopa" to "RoopaRamidi" results in a TypeError

for(var i=0; i<5; i++){
    console.log(i);
}
console.log("outside value",i);
// above line prints "outside value 5" because var is function-scoped, so the variable i is accessible outside the for loop and retains its last value (5) after the loop completes, which is then printed to the console
/*
for(let j=0; j<5; j++){
    console.log(j);
}
console.log("outside value",j);
*/
// above line throws an error because let is block-scoped, so the variable j is only accessible within the for loop block and is not defined outside of it, resulting in a ReferenceError when trying to access j outside the loop
/*
for(const k=0; k<5; k++){
    console.log(k);
}
    */
// above line throws an error because const is block-scoped and does not allow reassignment, so trying to increment k in the for loop results in a TypeError since k cannot be changed after its initial assignment to 0

let a 
var b 
//const c

console.log(a);
// above line prints undefined because a is declared with let but not initialized, so it has the default value of undefined
console.log(b); 
// above line prints undefined because b is declared with var but not initialized, so it has the default value of undefined
//console.log(c);
// above line throws an error because c is declared with const but not initialized, and const variables must be initialized at the time of declaration, so trying to access c without initialization results in a SyntaxError

console.log("=========================");
var greeting="Hello"
if(true){
    var greeting="Hi"
    console.log(greeting);
    // above line prints "Hi" because var is function-scoped, so the variable greeting is redeclared and updated within the if block, and console.log displays the updated value "Hi"
}   
console.log("outside if condiction:",greeting);
// above line prints "outside if condition: Hi" because var is function-scoped, so the variable greeting is redeclared and updated within the if block, and this change affects the variable greeting outside the block as well, resulting in "Hi" being printed instead of "Hello"
// if we run above code with let instead of var, it will print "Hello" outside the if condition because let is block-scoped, so the variable greeting declared inside the if block does not affect the variable greeting declared outside the block, and console.log displays the original value "Hello"
// if we run above code with const instead of var, it will throw an error because const does not allow redeclaration or reassignment, so trying to declare greeting again inside the if block results in a SyntaxError