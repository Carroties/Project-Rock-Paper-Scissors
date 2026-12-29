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
        output.innerText = "Try again!";
    } else if (choice == computerChoice) {
        output.innerText = "It was a draw!"
    } else if (
        (choice == "rock" && computerChoice == "scissors") ||
        (choice == "paper" && computerChoice == "rock") ||
        (choice == "scissors" && computerChoice == "paper")
    ) {
        output.innerText = "You won!";
    } else {
        output.innerText = "You lost!"
    }

    console.log(choice);
    console.log(computerChoice);
});