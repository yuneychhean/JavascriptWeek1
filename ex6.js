let choice = [ "Rock", "Paper", "Scissor"];
let player = Math.floor(Math.random() * 2);
let computer = Math.floor(Math.random() * 2);

let X = "Player choose" + choice[player] +  "and" + " Computer choose" + choice[computer];

if( player == computer){
    console.log (X + "it's a tie game");

} else if( player == 0 && computer == 1||
           player == 1 && computer == 2 ||
           player == 2 && computer == 0
){
    console.log ( X + "computer win");
} else{
    console.log (X + "player win");
}