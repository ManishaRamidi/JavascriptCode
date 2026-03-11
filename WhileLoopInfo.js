/*
while(true) {
    console.log("Hello World");
}
// above code creates an infinite loop that continuously prints "Hello World" to the console, and it will keep running until it is manually stopped or interrupted, as there is no condition to break the loop.
// to stop press Ctr + C .
*/
let sum=5;
while(sum<50){
    console.log("The sum is:", sum);
    if(sum===7){
        break;
    }
    sum++;
}
for (let i=0; i<10; i++){
    if(i===3){
        continue;
    }
    console.log("i value is:", i);
}

//do while loop
let count=10;
do{
    console.log("Count value is:", count);
    count++;
}while(count<15);