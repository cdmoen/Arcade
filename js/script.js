const gameOver = document.getElementById("gameover-window");
const gamePlay = document.getElementById("gameplay-window");
let keepPlaying = true;
let choice;

let endSession = () => {
    gameOver.style.display = "flex";
    gamePlay.style.display = "none";
}

let askPlayer = function () {
    choice = prompt("Play another game? y/n");
    choice === "y" ? null : endSession();
}

function playGuessingGame() {
    while (true) {
        let randomNumber = Math.floor(Math.random() * 10) + 1;

        let userInput = Number(prompt("Guess a number between 1 and 10"));
        let counter = 1;

        while (userInput != randomNumber) {
            if (userInput < randomNumber) {
                counter++;
                userInput = Number(prompt("Your guess was too low, guess again."));
            }
            else if (userInput > randomNumber) {
                counter++;
                userInput = Number(prompt("Your guess was too high, guess again."));
            }
            else {
                userInput = Number(prompt("Invalid user input"));
            }
        }
        if (userInput === randomNumber) {
            prompt(`You guessed it in ${counter} guesses!`);
        }

        let playAgain = prompt(`Would you like to play again? y/n`);
        if (playAgain === null || playAgain.toLowerCase() === "n") {
            alert("Thanks for playing!")
            break;
        }
        else if (playAgain.toLowerCase() === "y") {
            continue;
        }
        else {
            alert("Invalid entry. Press button to play again.")
            break;
        }
    };
    askPlayer();
};

let askTheOracle = function () {
    let askAgain;
    let userQuestion;
    let answer;
    const answers = [
        "All signs point to yes!",
        "The spirits say no.",
        "It is quite possible...",
        "It is doubtful...",
        "Yes, definitely!",
        "Never!!!",
        "Ask again later?",
        "Outlook not so good...",
    ];

    while (true) {
        userQuestion = prompt(`I'm the oracle!\nAsk me a question about your future:`);
        answer = answers[Math.floor(Math.random() * answers.length)];
        alert(`Consulting the spirits ...\n\n\n${answer}\n\n`)
        askAgain = prompt("would you like to ask another question?");
        if (askAgain.toLowerCase() === "yes") {
            continue;
        }
        else {
            break;
        }
    }
    alert("Thank you for consulting the Oracle!");
    askPlayer();
};

let bearNinjaHunter = () => {

    const results = ["Bear", "Ninja", "Hunter"];
    const choices = ["bear", "ninja", "hunter"];
    let winner = "";



    // get player name
    let playerName = prompt('Welcome to Bear Hunter Ninja! Please enter your name to get started: ');
    if (playerName === null || playerName === "") {
        document.getElementById("alert").style.display = "";
        document.getElementById("alert").innerHTML = "Please press F5 to play again.";
        throw "Please press F5 to play again.";
    }
    else if (!isNaN(playerName)) {
        document.getElementById("alert").style.display = "";
        document.getElementById("alert").innerHTML = "Invalid entry\nPlease press F5 to play again.";
        throw "Invalid entry\nPlease press F5 to play again.";
    }
    alert(`Hi ${playerName} Let's Play!`);


    while (true) {
        // Get computer choice and player Choice
        let computerChoice = choices[Math.floor(Math.random() * choices.length)];
        let playerChoice = prompt(`Who are you: Bear, Ninja, or Hunter?`);
        if (playerChoice === null) {
            alert("Press button to play again.")
            break;
        }
        else if (!choices.includes(playerChoice.toLowerCase())) {
            alert("Invalid entry. Press button to play again.")
            break;
        }
        else {
            playerChoice = playerChoice.toLowerCase();
        }


        // Determine winner

        if (playerChoice === "ninja" && computerChoice === "hunter") {
            winner = "player";
        } else if (playerChoice === "hunter" && computerChoice === "bear") {
            winner = "player";
        } else if (playerChoice === "bear" && computerChoice === "ninja") {
            winner = "player";
        } else if (playerChoice === "ninja" && computerChoice === "bear") {
            winner = "computer";
        } else if (playerChoice === "hunter" && computerChoice === "ninja") {
            winner = "computer";
        } else if (playerChoice === "bear" && computerChoice === "hunter") {
            winner = "computer";
        } else {
            winner = "tie";
        }


        // DISPLAY CHOICES
        playerChoice = results[choices.indexOf(playerChoice)]
        computerChoice = results[choices.indexOf(computerChoice)]
        alert(`${playerName} you chose ${playerChoice}!\nThe computer chose ${computerChoice}!`);

        // DISPLAY WINNER
        switch (winner) {
            case "player":
                alert("You win!")
                break;
            case "computer":
                alert("You lose!")
                break;
            case "tie":
                alert("It's a tie!")
                break;
        }
        // PLAY AGAIN?
        let playAgain = prompt(`${playerName}, would you like to play again, Yes or No?`);
        if (playAgain === null || playAgain.toLowerCase() === "no") {
            alert("Thanks for playing!")
            break;
        }
        else if (playAgain.toLowerCase() === "yes") {
            continue;
        }

        else {
            alert("Invalid entry. Press button to play again.")
            break;
        }
    }
    askPlayer();
};