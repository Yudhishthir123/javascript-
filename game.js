let userScore = 0;
let compScore = 0;
let roundsPlayed = 0; 

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const resetBtn = document.querySelector("#reset");

// Computer choice function
const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const drawGame = () => {
    msg.innerText = "Game was a Draw. Play Again!";
    msg.style.backgroundColor = "#CC5803";
};

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You Lost! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
};

const playGame = (userChoice) => {
    if (roundsPlayed >= 10) {
        msg.innerText = "Game Over! Click Reset to Play Again.";
        return;
    }

    roundsPlayed++; 

    const compChoice = genCompChoice();
    
    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }

    if (roundsPlayed >= 10) {
        msg.innerText = `Game Over! Final Score - You: ${userScore}, Computer: ${compScore}`;
        choices.forEach(choice => choice.style.pointerEvents = "none");
    }
};

// Event listeners for choices
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});

// Reset function
const resetGame = () => {
    userScore = 0;
    compScore = 0;
    roundsPlayed = 0;
    userScorePara.innerText = userScore;
    compScorePara.innerText = compScore;
    msg.innerText = "Game Reset! Play Again.";
    msg.style.backgroundColor = "#333";
    choices.forEach(choice => choice.style.pointerEvents = "auto"); 
};

resetBtn.addEventListener("click", resetGame);
