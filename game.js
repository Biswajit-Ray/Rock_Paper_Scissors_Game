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
let PlayerScore = 0,
  ComputerScore = 0;
function roundcounter() {
  let RoundCount = parseInt(
    prompt("Please the number of rounds you want to play")
  );
  if (RoundCount % 2 === 0) {
    alert("Please enter an odd integer");
  }
  return RoundCount;
}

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
      alert("You lucked out this time!");
      PlayerScore++;
    } else if (gCC === "paper") {
      alert("Oooh What a coincidcence!");
    } else {
      alert("Seems like AI takeover isn't very far away");
      ComputerScore++;
    }
  } else if (gPC === "scissor") {
    if (gCC === "rock") {
      alert("Seems like AI takeover isn't very far away");
      ComputerScore++;
    } else if (gCC === "paper") {
      alert("You lucked out this time");
      PlayerScore++;
    } else {
      alert("Oooh What a coincidcence!");
    }
  } else {
    alert("Something Went Wrong!!!");
  }
}
