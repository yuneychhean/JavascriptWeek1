const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question("Enter a number: ", (input) => {
    let a = parseInt(input);

    if (a % 3 == 0 && a % 5 == 0) {
        console.log("divisible by 3 and 5");
    } else {
        console.log("not divisible by 3 and 5");
    }
    readline.close();
});
// 2

let day = "Sunday";

if( day != "sunday"){
    console.log ("it's a weekday");
} else {
    console.log ("it's weekend");
}

// 3

let color = "Other color";

if(color == "Red"){
    console.log ("stop");

} else if (color == "Green"){
    console.log ("go");

}else if ( color == "Yellow"){
    console.log("slow down");
} else{
    console.log("invalid color");
}















