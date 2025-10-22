let userScore = 0;
let computerScore = 0;

function playGame(userChoice) {
    // Generate random number between 0 and 3
    let randomNumber = Math.random() * 3;
    let computerChoice;

    // Determine computer's choice
    if (randomNumber > 0 && randomNumber <= 1) {
        computerChoice = 'Bat';
    } else if (randomNumber > 1 && randomNumber <= 2) {
        computerChoice = 'Ball';
    } else {
        computerChoice = 'Stump';
    }

    // Determine the winner
    let resultMsg = '';
    if (userChoice === computerChoice) {
        resultMsg = "It's a tie!";
    } else if (
        (userChoice === 'Bat' && computerChoice === 'Ball') ||
        (userChoice === 'Ball' && computerChoice === 'Stump') ||
        (userChoice === 'Stump' && computerChoice === 'Bat')
    ) {
        resultMsg = 'You won!';
        userScore++;
    } else {
        resultMsg = 'Computer won!';
        computerScore++;
    }

    // Update score display
    document.getElementById('userScore').textContent = userScore;
    document.getElementById('computerScore').textContent = computerScore;

    // Show result
    alert(`You chose ${userChoice}. Computer chose ${computerChoice}. ${resultMsg}`);
}
