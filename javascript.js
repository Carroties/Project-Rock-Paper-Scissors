function getComputerChoice() {
    const computerChoice = Math.floor(Math.random() * 3);

    if (computerChoice == 0) {
        return "rock";
    } else if (computerChoice == 1) {
        return "paper";
    } else if (computerChoice == 2) {
        return "scissors";
    }
};

function getHumanChoice() {
    let input = prompt("So... what's your choice? (rock/paper/scissors)");

    if (!(input == null)) {
        input = input.toLowerCase();
    }

    if (input === "rock") {
        return "rock";
    } else if (input === "paper") {
        return "paper";
    } else if (input === "scissors") {
        return "scissors";
    } else {
        return "Invalid";
    }
}

const promptButton = document.querySelector("#promptButton");
const output = document.querySelector("#output");

promptButton.addEventListener("click", () => {
    const choice = getHumanChoice();
    const computerChoice = getComputerChoice();
    
    if (choice == "Invalid") {
        output.innerText = "Your choice was INVALID, Try again!";
    } else if (choice == computerChoice) {
        output.innerHTML = `Player: ${choice} \nComputer: ${computerChoice} \nIt was a draw!`;
    } else if (
        (choice == "rock" && computerChoice == "scissors") ||
        (choice == "paper" && computerChoice == "rock") ||
        (choice == "scissors" && computerChoice == "paper")
    ) {
        output.innerHTML = `Player: ${choice} \nComputer: ${computerChoice} \nYou won!`;
    } else {
        output.innerText = `Player: ${choice} \nComputer: ${computerChoice} \nYou lost`;
    }

    console.log(choice);
    console.log(computerChoice);
});