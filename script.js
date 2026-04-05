let choices = document.querySelectorAll(".symbols");
let msg = document.querySelector("#statustag");

// considering rock = 1, paper = 2, scissor = 3
const genCompChoice = () => {
    return Math.floor(Math.random() * 3) + 1;
};

const drawGame = () => {
    msg.innerText = "Game was draw. Play again.";
    msg.style.backgroundColor = "gray";
};

const win = () => {
    msg.innerText = "You win!";
    msg.style.backgroundColor = "green";
    let userscore = document.querySelector("#userscore");
    userscore.innerText = parseInt(userscore.innerText) + 1;
};

const lose = () => {
    msg.innerText = "You lose!";
    msg.style.backgroundColor = "red";
    let compscore = document.querySelector("#compscore");
    compscore.innerText = parseInt(compscore.innerText) + 1;
};

const playGame = (userChoice) => {
    const compChoice = genCompChoice();

    if (userChoice === compChoice) {
        drawGame();
    } else if (
        (userChoice === 1 && compChoice === 3) ||
        (userChoice === 2 && compChoice === 1) ||
        (userChoice === 3 && compChoice === 2)
    ) {
        win();
    } else {
        lose();
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        if (userChoice === "rock") {
            playGame(1);
        } else if (userChoice === "paper") {
            playGame(2);
        } else if (userChoice === "scissor") {
            playGame(3);
        }
    });
});
