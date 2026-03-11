let obj={}
console.log(typeof obj);
//
let obj1={name:"Manisha", age:25, city:"Delhi",ismarrieed:false,status:null}
console.log(obj1);
// above line prints {name:"Manisha", age:25, city:"Delhi"} because obj1 is an object with properties name, age, and city, and console.log displays its value
console.log(typeof obj1);
// above line prints object because obj1 is an object and typeof operator returns "object" for objects
console.log(obj1.name);
// above line prints "Manisha" because obj1.name accesses the name property of the object obj1 and returns its value, which is "Manisha"
console.log(obj1.age);
// above line prints 25 because obj1.age accesses the age property of the object obj1 and returns its value, which is 25
console.log(obj1.city);
// above line prints "Delhi" because obj1.city accesses the city property of the object obj1 and returns its value, which is "Delhi"
console.log(obj1["status"]);
console.log(obj1["Salary"]);
// above line prints undefined because obj1["Salary"] attempts to access the Salary property of the object obj1, but there is no such property defined in obj1, so it returns undefined to indicate that the value is not defined
obj1.Salary=10000;
console.log(obj1);
// above line prints {name:"Manisha", age:25, city:"Delhi", Salary:10000} because obj1.Salary=10000 adds a new property Salary with the value 10000 to the object obj1, and console.log displays the updated object
obj1["Department"]="IT"
console.log(obj1);
// above line prints {name:"Manisha", age:25, city:"Delhi", Salary:10000, Department:"IT"} because obj1["Department"]="IT" adds a new property Department with the value "IT" to the object obj1, and console.log displays the updated object
delete obj1.age;
console.log(obj1);
// above line prints {name:"Manisha", city:"Delhi", Salary:10000, Department:"IT"} because delete obj1.age removes the age property from the object obj1, and console.log displays the updated object without the age property
let obj2={
    "state":"Hyderabad",    
    "country":"India",
}
obj1.address=obj2;
console.log("=========================");

console.log(obj1);
// above line prints {name:"Manisha", city:"Delhi", Salary:10000, Department:"IT", address:{state:"Hyderabad", country:"India"}} because obj1.address=obj2 adds a new property address to the object obj1 and assigns it the value of obj2, which is another object with properties state and country, and console.log displays the updated object with the nested object structure
obj2.myfam=["Mumma","akkaya","Nanna","bujj"]
console.log("================");
console.log(obj2);
// above line prints {state:"Hyderabad", country:"India", myfam:["Mumma","akkaya","Nanna","bujj"]} because obj2.myfam=["Mumma","akkaya","Nanna","bujj"] adds a new property myfam to the object obj2 and assigns it an array with the values "Mumma", "akkaya", "Nanna", and "bujj", and console.log displays the updated object with the new property and its value
console.log(obj1.address.country);
// above line prints "India" because obj1.address.country accesses the country property of the nested object address within obj1 and returns its value, which is "India"
console.log(obj2.myfam[3]);
// above line prints "bujj" because obj2.myfam[3] accesses the element at index 3 of the array myfam, which is the value "bujj", and returns it
let myfun=function(){
    console.log("This is a function ");
}
obj2.myfun1=function(){
    console.log("This is another function");
}
// above lines define two functions, myfun and myfun1, and assign them as properties of the object obj2. The first function logs "This is a function" to the console when called, and the second function logs "This is another function" to the console when called. These functions can be invoked using obj2.myfun() and obj2.myfun1() respectively to execute their functionality.

let Manisha=obj2
// above line assigns the reference of the object obj2 to the variable Manisha, so Manisha now points to the same object in memory as obj2. Any changes made to the object through either Manisha or obj2 will affect the same underlying object, since they both reference the same object in memory.
console.log(Manisha);
// above line prints {state:"Hyderabad", country:"India", myfam:["Mumma","akkaya","Nanna","bujj"], myfun:function(){...}, myfun1:function(){...}} because Manisha is assigned the reference to the object obj2, so it points to the same object in memory. Therefore, when console.log(Manisha) is executed, it displays the contents
console.log(typeof Manisha);
// above line prints object because Manisha is a reference to the same object as obj2, and typeof operator returns "object" for objects
delete Manisha.myfun
console.log(Manisha);
// above line prints {state:"Hyderabad", country:"India", myfam:["Mumma","akkaya","Nanna","bujj"], myfun1:function(){...}} because delete Manisha.myfun removes the myfun property from the object that Manisha references (which is the same object as obj2), and console.log displays the updated object without the myfun property
console.log(obj2);
// above line also prints {state:"Hyderabad", country:"India", myfam:["Mumma","akkaya","Nanna","bujj"], myfun1:function(){...}}