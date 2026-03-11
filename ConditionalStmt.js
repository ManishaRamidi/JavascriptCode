/*
if (true) {
    console.log("The condition is true");
}
// above line prints "The condition is true" because the condition is true and the code block inside the if statement is executed, resulting in the message being printed to the console
if (false) {
    console.log("The condition is false");
}
// above line does not print anything because the condition is false and the code block inside the if statement is not executed
if (5 > 3) {
    console.log("5 is greater than 3");
}
// above line prints "5 is greater than 3" because the condition 5 > 3 is true, and the code block inside the if statement is executed, resulting in the message being printed to the console
else {
    console.log("The condition is false");
}
*/

let browserName="Chrome"
/*
if(browserName.includes("Chrome")){
    console.log("The browser Chrome is being used");
}
else if(browserName.includes("Firefox")||browserName.includes("FF")){
    console.log("The browser Firefox is being used");
}
else if(browserName.includes("Edge")){
    console.log("The browser Edge is being used");
}
else{
    console.log("The browser is not Chrome, Firefox, or Edge");
}
*/
// above lines print "The browser Chrome is being used" because the condition browserName.includes("Chrome") is true, and the code block inside that if statement is executed, resulting in the message being printed to the console, while the other conditions are not evaluated since the first condition is already satisfied

switch(browserName){
    case "Chrome":
        console.log("The browser Chrome is being used");        
        break;
    case "Firefox":
        console.log("The browser Firefox is being used");
        break;
    case "Edge":
        console.log("The browser Edge is being used");      
        break;
    default:
        console.log("The browser is not Chrome, Firefox, or Edge");
        break;
}

let date=new Date()
console.log(date);
let day=date.getDay()
// above line prints the current day of the week as a number (0-6) where 0 represents Sunday, 1 represents Monday, and so on, based on the current date when the code is executed
console.log(day);
switch (day) {
    case 0:
        console.log("Today is Sunday");
        break;
    case 1:
        console.log("Today is Monday");
        break;
    case 2:
        console.log("Today is Tuesday");
        break;
    case 3:
        console.log("Today is Wednesday");
        break;
    case 4:
        console.log("Today is Thursday");
        break;
    case 5:
        console.log("Today is Friday");
        break;
    case 6:
        console.log("Today is Saturday");
        break;
        break;

    default:
        break;
}
