/*let ename="Manisha"
console.log(ename);
console.log(typeof ename);
let fname=new String("Manisha")
console.log(fname);
console.log(typeof fname);
*/
//methods and properties of string
let MytestStr="This is learning about String in JavaScript on 10th June 2026";
console.log(MytestStr.length);
console.log(MytestStr.includes("is"));
//output is boolean value. above line returns true because "is" is present in the string
console.log(MytestStr.startsWith("This"));
console.log(MytestStr.startsWith("this"));
// above line returns false because of case sensitivity
console.log(MytestStr.endsWith("JavaScript"));
console.log(MytestStr.endsWith("javascript"));
console.log(MytestStr.split(" "));
let arr=MytestStr.split(" ");
console.log(arr[3]);
console.log(MytestStr.toUpperCase());
console.log(MytestStr.toLowerCase());
console.log(MytestStr.trim());
console.log(MytestStr.replace("String","STR"));
let value=MytestStr.split(" ")[10]
console.log(typeof value);
// above line returns string because split method returns a string value
let num=parseInt(value)
// above line returns number because parseInt method returns a number value if the string contains a valid number
console.log(typeof num);
console.log(num);
// above line prints 2026 because parseInt method extracts the number from the string and returns it as a number value

let value2=MytestStr.split(" ")[9]
console.log(value2);
// above line returns "June" because split method splits the string into an array of substrings based on the specified separator (in this case, a space) and returns the substring at index 9, which is "June"
let num2=parseInt(value2)
// above line returns NaN because parseInt method cannot extract a valid number from the string "June" and returns NaN (Not a Number) to indicate that the conversion was unsuccessful
console.log(typeof num2);
// above line still returns number because parseInt method returns a number value even if the conversion was unsuccessful and returns NaN, which is of type number
console.log(num2);
// above line prints NaN because parseInt method cannot extract a valid number from the string "June" and returns NaN (Not a Number) to indicate that the conversion was unsuccessful

if (num==2026){
  console.log("The year is 2026");
}
else{
  console.log("The year is not 2026");
}

//template literals
let msg=`the amount to be paid is '100' USD`
console.log(msg);
// Prints  - the amount to be paid is '100' USD
let msg1='the amount to be paid is \'100\' USD'
// Prints  - the amount to be paid is '100' USD
console.log(msg1);

let msg2=`the amount to be paid is '100' 
USD`
console.log(msg2);
// Prints  - the amount to be paid is '100'
//           USD
let msg3='the amount to be paid is \'100\' \nUSD'
console.log(msg3);
// Prints  - the amount to be paid is '100' 
//           USD
let msg4=`the amount to be paid is "100" USD`
// Prints  - the amount to be paid is "100" USD
console.log(msg4);
let x=200
let msg5=`the amount to be paid is ${x} USD`
console.log(msg5);
// Prints  - the amount to be paid is 200 USD