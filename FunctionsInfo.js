function newFun()
{
    console.log("This is a new function");
}

console.log(newFun());

function Showname(fname,lname) {
    return fname+" "+lname
   // console.log("Hello " + fname + " " + lname);
}
console.log(Showname('Manisha','Ramidi'));
console.log(typeof Showname);

let myfunc=function f1()
{
    console.log("This is function 1");
    return 4
}
myfunc();
let result=myfunc();
console.log(result);
// above line prints 4 because the function f1 returns the value 4, and when we call myfunc(), it executes the function and returns that value, which is then stored in the variable result and printed to the console  
let myfunc2=function()
// this is an anonymous function assigned to the variable myfunc2, which can be called using myfunc2() to execute the code inside the function and return the value "Hello"
{
    console.log("This is function 2");
    return "Hello"
}   
myfunc2();

let myfunNew=function(n1,n2,n3  ) {
    console.log("This is a new function with parameters");
    return n1+n2+n3   
}
console.log(myfunNew(10,20,30));

//add func into object
let obj={
    name:"Manisha",
    f3:function(){
        console.log("This is function 3 inside an object");
    }
}

console.log(obj.f3());

let arr=[12,"Manisha", f4=function(){
    console.log("This is function 4 inside an array");
}]
arr[2]();
// above line prints "This is function 4 inside an array" because arr[2] accesses the element at index 2 of the array arr, which is the function f4, and calling arr[2]() executes that function, resulting in the console.log statement being executed and printing the message to the console

let x=arr[2]
x();
// above line also prints "This is function 4 inside an array" because x is assigned the reference to the function f4 (which is the same function as arr[2]), and calling x() executes that function, resulting in the console.log statement being executed and printing the message to the console

let y=function f5(){
    console.log("This is function 5");
}
y()
// above line prints "This is function 5" because y is assigned the reference to the function f5, and calling y() executes that function, resulting in the console.log statement being executed and printing the message to the console
//Arrow function
let z=()=>{
    console.log("This is an arrow function");
}
z();
// above line prints "This is an arrow function" because z is assigned an arrow function that logs the message to the console, and calling z() executes that function, resulting in the console.log statement being executed and printing the message to the console

let sum=(a,b)=>{
    console.log("arrow function with action");
    return a+b
}   
sum(10,20);
// above line prints "arrow function with action" because sum is assigned an arrow function that logs the message to the console and returns the sum of a and b, and calling sum(10,20) executes that function, resulting in the console.log statement being executed and printing the message to the console, and then returning the value 30 (the sum of 10 and 20)
console.log(sum);
// above line prints the function definition of the arrow function assigned to sum, which is () => { console.log("arrow function with action"); return a + b; }, because when we log a function variable to the console, it displays the code of the function itself rather than executing it.
console.log(sum(10,21));

let myaddress=()=>{
    console.log("Hyderabad");
}
myaddress();

let fulladdress=(houseno,street)=>console.log(`${houseno} ${street} Hyderabad`);
fulladdress(19,"Kesari Street");
    
    