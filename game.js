console.log("Hello World");
function getComputerChoice() {
  let Computerchoice;
  let chance = Math.random() * 10;
  if (chance <= 3.3) {
    Computerchoice = "rock";
  } else if (chance <= 6.6) {
    Computerchoice = "paper";
  } else {
    Computerchoice = "scissor";
  }
  console.log(Computerchoice);
  return Computerchoice;
}
function getPlayerChoice() {
  let Player_Choice = prompt("Please enter your choice");
  let PlayerChoice = Player_Choice.toLowerCase();
  console.log(PlayerChoice);
  return PlayerChoice;
}
gCC = getComputerChoice();
gPC = getPlayerChoice();
let PlayerScore, ComputerScore, RoundCount;

function ComPare() {
  if (gPC === "rock") {
    if (gCC === "rock") {
      alert("Oooh What a coincidcence!");
    } else if (gCC === "paper") {
      alert("Seems like AI takeover isn't very far away");
      ComputerScore++;
    } else {
      alert("You lucked out this time");
      PlayerScore++;
    }
  } else if (gPC === "paper") {
    if (gCC === "rock") {
      alert("You lucked out this time");
      PlayerScore++;
    } else if (gCC === "paper") {
      alert("Oooh What a coincidcence!");
    } else {
      alert("Seems like AI takeover isn't very far away");
      ComputerScore++;
    }
  }
}
