//arithmetic operators
console.log(10/2);
// above line prints 5 because division operator (/) divides the left operand (10) by the right operand (2) and returns the result (5)
console.log(10/2.5);
// above line prints 4 because division operator (/) divides the left operand (10) by the right operand (2.5) and returns the result (4)
console.log(10/11);
// above line prints 0.9090909090909091 because division operator (/) divides the left operand (10) by the right operand (11) and returns the result (0.9090909090909091)
console.log(10/0);
// above line prints Infinity because division operator (/) divides the left operand (10) by the right operand (0) and returns Infinity to indicate that the result is undefined or unbounded
console.log(0/10);
// above line prints 0 because division operator (/) divides the left operand (0) by the right operand (10) and returns the result (0)
console.log(10%3);
// above line prints 1 because modulus operator (%) divides the left operand (10) by the right operand (3) and returns the remainder (1)
console.log(10%2);
// above line prints 0 because modulus operator (%) divides the left operand (10) by the right operand (2) and returns the remainder (0)
console.log(10*3);
// above line prints 30 because multiplication operator (*) multiplies the left operand (10) by the right operand (3) and returns the result (30)
console.log(10-3);
// above line prints 7 because subtraction operator (-) subtracts the right operand (3) from the left operand (10) and returns the result (7)
console.log(10+3);
// above line prints 13 because addition operator (+) adds the left operand (10) to the right operand (3) and returns the result (13)
console.log("Manisha"/0);
// above line prints NaN because division operator (/) divides the left operand ("Mukesh") by the right operand (0) and returns NaN (Not a Number) to indicate that the result is undefined or unrepresentable as a number
console.log(10/undefined);
// above line prints NaN because division operator (/) divides the left operand (10) by the right operand (undefined) and returns NaN (Not a Number) to indicate that the result is undefined or unrepresentable as a number
let result=10+20;
console.log(result);
// above line prints 30 because addition operator (+) adds the left operand (10) to the right operand (20) and returns the result (30)
let result1=10+20+"Mainsha";
// above line prints "30Mainsha" because addition operator (+) first adds the left operand (10) to the right operand (20) and returns the result (30), then concatenates the result (30) with the string "Mainsha" and returns the final result ("30Mainsha")
console.log(result1);
let result2=10+20+" "+"Mainsha";
console.log(result2);
// above line prints "30 Mainsha" because addition operator (+) first adds the left operand (10) to the right operand (20) and returns the result (30), then concatenates the result (30) with a space (" ") and returns "30 ", then concatenates "30 " with the string "Mainsha" and returns the final result ("30 Mainsha")
let result3="Mainsha"+10+20;
console.log(result3);
// above line prints "Mainsha1020" because addition operator (+) first concatenates the left operand ("Mainsha") with the right operand (10) and returns "Mainsha10", then concatenates "Mainsha10" with the right operand (20) and returns the final result ("Mainsha1020")
let num = "5"+5;
console.log(num);
// above line prints "55" because addition operator (+) concatenates the left operand ("5") with the right operand (5) and returns the result ("55") as a string
let num1 = "5"-5;
console.log(num1);
// above line prints 0 because subtraction operator (-) converts the left operand ("5") to a number (5) and subtracts the right operand (5) from it, returning the result (0)   
console.log(10/true);
// above line prints 10 because division operator (/) divides the left operand (10) by the right operand (true, which is converted to 1) and returns the result (10)
console.log(10/false);
// above line prints Infinity because division operator (/) divides the left operand (10) by the right operand (false, which is converted to 0) and returns Infinity to indicate that the result is undefined or unbounded
console.log("5"*5);
// above line prints 25 because multiplication operator (*) converts the left operand ("5") to a number (5) and multiplies it by the right operand (5) and returns the result (25)  
console.log("5"/5);
// above line prints 1 because division operator (/) converts the left operand ("5") to a number (5) and divides it by the right operand (5) and returns the result (1)  
console.log("Manisha"*5);
// above line prints NaN because multiplication operator (*) converts the left operand ("Manisha") to a number (NaN) and multiplies it by the right operand (5) and returns NaN (Not a Number) to indicate that the result is undefined or unrepresentable as a number

let num2="11"
console.log(typeof num2);
// above line prints string because num2 is assigned a string value ("11") and typeof operator returns the type of the operand, which is "string" in this case
let num3=11
console.log(typeof num3);
// above line prints number because num3 is assigned a number value (22) and typeof operator returns the type of the operand, which is "number" in this case
if(num2==num3){
  console.log("num2 and num3 are equal");
}   
else{
  console.log("num2 and num3 are not equal");
}
// above lines print "num2 and num3 are equal" because the equality operator (==) compares the values of num2 and num3 after performing type coercion, which converts the string "11" to the number 11 before comparison, resulting in true
if(num2===num3){
  console.log("num2 and num3 are strictly equal");
}
else{  console.log("num2 and num3 are not strictly equal");
}

///logical operators
let a=true;
let b=false;
console.log(a && b);
// above line prints false because logical AND operator (&&) returns true only if both operands (a and b) are true, but in this case, b is false, so the result is false
console.log(a || b);
// above line prints true because logical OR operator (||) returns true if at least one of the operands (a or b) is true, and in this case, a is true, so the result is true
console.log(!a);
// above line prints false because logical NOT operator (!) negates the value of a, which is true, and returns false
console.log(!b);
// above line prints true because logical NOT operator (!) negates the value of b, which is false, and returns true
console.log(16>10);
// above line prints true because the greater than operator (>) compares the left operand (16) with the right operand (10) and returns true if the left operand is greater than the right operand, which is the case here
let str1="this is test"
let str2="test"
if(str1.includes(str2)){
  console.log("str1 contains str2");
}   
else{  console.log("str1 does not contain str2");
}
// above lines print "str1 contains str2" because the includes() method checks if the string str1 contains the substring str2, and since "test" is present in "this is test", it returns true, resulting in the message being printed

let num4=5;
num4+=5
console.log(num4);
// above line prints 10 because the addition assignment operator (+=) adds the right operand (5) to the left operand (num4, which is initially 5) and assigns the result back to num4, updating its value to 10
num4-=2
console.log(num4);
// above line prints 8 because the subtraction assignment operator (-=) subtracts the right operand (2) from the left operand (num4, which is currently 10) and assigns the result back to num4, updating its value to 8
num4*=3
console.log(num4);
// above line prints 24 because the multiplication assignment operator (*=) multiplies the left operand (num4, which is currently 8) by the right operand (3) and assigns the result back to num4, updating its value to 24
num4/=4
console.log(num4);  
// above line prints 6 because the division assignment operator (/=) divides the left operand (num4, which is currently 24) by the right operand (4) and assigns the result back to num4, updating its value to 6
num4%=5
console.log(num4);
// above line prints 1 because the modulus assignment operator (%=) divides the left operand (num4, which is currently 6) by the right operand (5) and assigns the remainder back to num4, updating its value to 1