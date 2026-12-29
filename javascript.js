// Step 2: Get the computer's choice randomly
function getComputerChoice() {
  const randomNumber = Math.random();

  if (randomNumber < 1 / 3) {
    return "rock";
  } else if (randomNumber < 2 / 3) {
    return "paper";
  } else {
    return "scissors";
  }
}

// Step 3: Get the human player's choice via prompt
function getHumanChoice() {
  return prompt("Enter your choice: rock, paper, or scissors");
}

// Step 6: Play the entire 5-round game
function playGame() {
  // Step 4: Score variables moved inside playGame
  let humanScore = 0;
  let computerScore = 0;

  // Step 5: Logic to play a single round
  function playRound(humanChoice, computerChoice) {
    const normalizedHuman = humanChoice.toLowerCase();

    if (normalizedHuman === computerChoice) {
      console.log(`It's a tie! You both chose ${normalizedHuman}.`);
    } else if (
      (normalizedHuman === "rock" && computerChoice === "scissors") ||
      (normalizedHuman === "paper" && computerChoice === "rock") ||
      (normalizedHuman === "scissors" && computerChoice === "paper")
    ) {
      humanScore++;
      console.log(`You win! ${normalizedHuman} beats ${computerChoice}.`);
    } else {
      computerScore++;
      console.log(`You lose! ${computerChoice} beats ${normalizedHuman}.`);
    }
  }

  // Play 5 rounds
  for (let i = 1; i <= 5; i++) {
    console.log(`--- Round ${i} ---`);
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
  }

  // Declare the final winner
  console.log("--- Final Score ---");
  console.log(`Human: ${humanScore} | Computer: ${computerScore}`);

  if (humanScore > computerScore) {
    console.log("Congratulations! You won the game!");
  } else if (computerScore > humanScore) {
    console.log("Game over! The computer won the game.");
  } else {
    console.log("It's a tie game!");
  }
}

// Start the game
playGame();