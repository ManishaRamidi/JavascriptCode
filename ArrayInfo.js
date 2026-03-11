let arr=[4,7,8,"Manisha", true, null, undefined, {name:"Manisha"}, [1,2,3]]
console.log(arr);
// above line prints an empty array [] because arr is initialized as an empty array and console.log displays its value
console.log(typeof arr);
// above line prints object because in JavaScript, arrays are a type of object and typeof operator returns "object" for arrays
console.log(arr[1]);
// above line prints 7 because arr[1] accesses the element at index 1 of the array arr, which is 7
console.log(arr[4]);
// above line prints true because arr[4] accesses the element at index 4 of the array arr, which is true
console.log(arr[7]);
// above line prints {name:"Manisha"} because arr[7] accesses the element at index 7 of the array arr, which is an object with name "Manisha"
console.log(arr[8]);
// above line prints [1,2,3] because arr[8] accesses the element at index 8 of the array arr, which is an array [1,2,3]
console.log(arr.length);
// above line prints 9 because arr.length returns the number of elements in the array arr, which is 9
console.log(arr[arr.length-1]);
// above line prints [1,2,3] because arr.length-1 calculates the index of the last element in the array arr (which is 8) and arr[arr.length-1] accesses that element, which is [1,2,3]
console.log(arr[10]);
// above line prints undefined because arr[10] tries to access the element at index 10 of the array arr, which does not exist, and returns undefined to indicate that the value is not defined
console.log(arr.push(10));
// above line prints 10 because arr.push(10) adds the element 10 to the end of the array arr and returns the new length of the array, which is 10
console.log(arr);
// above line prints [4,7,8,"Manisha", true, null, undefined, {name:"Manisha"}, [1,2,3], 10] because arr now contains the new element 10 at the end of the array
arr.unshift("new")
console.log(arr);
// above line prints ["new", 4,7,8,"Manisha", true, null, undefined, {name:"Manisha"}, [1,2,3], 10] because arr.unshift("new") adds the element "new" to the beginning of the array arr and shifts all existing elements to the right
arr.pop()
console.log(arr);
// above line prints ["new", 4,7,8,"Manisha", true, null, undefined, {name:"Manisha"}, [1,2,3]] because arr.pop() removes the last element (10) from the array arr and returns it, leaving the remaining elements in the array
arr.shift()
console.log(arr);
// above line prints [4,7,8,"Manisha", true, null, undefined, {name:"Manisha"}, [1,2,3]] because arr.shift() removes the first element ("new") from the array arr and returns it, leaving the remaining elements in the array
arr.splice(2, 1)
console.log(arr);
// above line prints [4,7,"Manisha", true, null, undefined, {name:"Manisha"}, [1,2,3]] because arr.splice(2, 1) removes 1 element starting from index 2 (which is the element 8) from the array arr and returns it, leaving the remaining elements in the array
arr.splice(1,3)
console.log(arr);
// above line prints [4, null, undefined, {name:"Manisha"}, [1,2,3]] because arr.splice(1, 3) removes 3 elements starting from index 1 (which are the elements 7, "Manisha", and true) from the array arr and returns them, leaving the remaining elements in the array
arr.splice(2, 0, "new1", "new2")
console.log(arr);
// above line prints [4, null, "new1", "new2", undefined, {name:"Manisha"}, [1,2,3]] because arr.splice(2, 0, "new1", "new2") adds the elements "new1" and "new2" at index 2 of the array arr without removing any elements (since the second argument is 0), and shifts the existing elements to the right to accommodate the new elements
let arr2=["java", "python", "c++"]
arr.push(arr2)
console.log(arr);
console.log("========================================");

// above line prints [4, null, "new1", "new2", undefined, {name:"Manisha"}, [1,2,3], ["java", "python", "c++"]] because arr.push(arr2) adds the array arr2 as a single element to the end of the array arr, resulting in a nested array structure where arr[7] is the array ["java", "python", "c++"]
let obj1={name:"Manisha", age:25}
arr.push(obj1)
console.log(arr);
console.log(arr[8].name);
console.log("=================");

// above line prints "Manisha" because arr[8] accesses the element at index 8 of the array arr, which is the object obj1 with name "Manisha", and arr[8].name accesses the name property of that object, returning "Manisha"
for(let i=0; i<arr.length; i++){
    console.log(arr[i]);
}
// above lines print each element of the array arr on a new line by iterating through the array using a for loop and accessing each element with arr[i]