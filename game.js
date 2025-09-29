// Guess the number game
const prompt = require("prompt-sync")();
function startGame(){

let randomNumber = Math.floor(Math.random() * 100 + 1);

let numberOfAttempts = 0;
let guessedCorrectly = false;
// console.log(randomNumber);

while (!guessedCorrectly) {
  let userInput = parseInt(prompt("Guess the number between 1 and 100 "));
  if (isNaN(userInput) || userInput > 100 || userInput < 1) {
    console.log("Please guess the number between 1 and 100.");
    continue;
  }
  numberOfAttempts++;
  if (userInput > randomNumber) {
    console.log("Guess the lower number -->");
  } else if (userInput < randomNumber) {
    console.log("Guess the higher number -->");
  } else {
    console.log(
      `Congratulations!, You guessed correctly and guessed in ${numberOfAttempts}`
    );
    guessedCorrectly = true;
    break;
  }
}

console.log(`You guessed in ${numberOfAttempts}`);
}

startGame();

let userChoice=prompt("Do you want to play the game? yes/no ");
if(userChoice="yes"){
    startGame();
    userChoice=prompt("Do you want to play the game? yes/no ");
    if(userChoice="no"){
        return;
    }
}
else{
    console.log("Thank you for playing !")
}


