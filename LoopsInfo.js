/*for(let i=0; i<5; i++){
    console.log(i);
}

for (let j=10; j>5; j--){
    console.log("jValue of j is",j);
}

for(let i=0; i<=100; i=i+3){
    console.log(i);
}
    
let i=0;
for(;i<5;i++){
    console.log(i);
}

let j=10;
for(;j>5){
    console.log("jValue of j is",j);
    j--;
}
    */

/*
   let arr=[4,7,8,"Manisha", true, null, undefined, {name:"Manisha"}, [1,2,3]]
    for(let i=0; i<arr.length; i++){
        console.log(arr[i]);
    }
    arr.forEach(element => {
        console.log("using forEach:", element);
    })
    for(let MyArr of arr){
        console.log("using for of loop:", MyArr);
    }

    for (let MyArr in arr){
        console.log("using for in loop:", MyArr);
    // above lines print the index of each element in the array arr on a new line by iterating through the array using a for-in loop and accessing each index with MyArr
        console.log("using for in loop to access value:", arr[MyArr]);
    // above lines print each element of the array arr on a new line by iterating through the array using a for loop and accessing each element with arr[i]
    }
    // above lines print each element of the array arr on a new line by iterating through the array using a for loop and accessing each element with arr[i]

    */
   /*
    let Rtext="Hello World"
    for(x of Rtext){
        console.log(x);
    }
        */
    let myObj={
        name:"Manisha",
        age:32,
        city:"Hyderabad",
        Avlstatus:false
    }
/*
    for(const key in myObj){
        if(myObj.hasOwnProperty.call(myObj, key)){
            const element = myObj[key]; }
        }
*/

for(let x in myObj){
    console.log(x); 
    console.log(myObj[x]);
    
}
    // above line prints the keys of the object myObj on a new line by iterating through the object using a for-in loop and accessing each key with x


