//I
const prompt = require('prompt-sync')();
 let a = prompt("Please enter a value:");

let check = a % 2 == 0 ? "Even" : "Odd";
console.log (` ${a} is an ${check}`);

// II
let age = prompt("Enter your ages:");
 let check1 = age > 18 ? "Adult" : "Minor";
 console.log("Your group age:", check1);

// III
let isstudent ;
 let checkStudent = isstudent ? "You're a student" : "You're not a student ";
 console.log(checkStudent);

// IV
let score = prompt ("Enter Your score:");
if(score >= 50){
    console.log("You're pass")
} else if (score <= 50 ){
    console.log ("you're failed");
}else {
    console.log ("invalid score");
}
let temp = prompt("Enter number temp:");
 let chechtemp = temp > 35 ? "Too hot " : "Noraml"
 console.log(chechtemp);
