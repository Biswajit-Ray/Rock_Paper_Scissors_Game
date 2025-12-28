console.log("Hello World");
let gCC,
  gPC,
  PlayerScore = 0,
  ComputerScore = 0,
  RoundCounter = 0,
  RoundCount = 1;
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

function roundcounter() {
  //COUNTS ROUNDS TO END THE GAME!!!!
  let RoundCount = parseInt(
    prompt("Please the number of rounds you want to play")
  );
  while (RoundCount % 2 === 0 && RoundCount < 15) {
    alert("Please enter an odd integer");
    RoundCount = parseInt(
      prompt("Please the number of rounds you want to play")
    );
  }
  return RoundCount;
}

function ComPare() {
  //PLAYS THE GAME ONCE!!!!!!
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
  console.log(PlayerScore);
  console.log(ComputerScore);

  return 0;
}
function game() {
  while (RoundCounter < RoundCount) {
    roundcounter();
    getPlayerChoice();
    getComputerChoice();
    ComPare();
    RoundCounter++;
  }
}
game();
