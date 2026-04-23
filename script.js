let randomNumber = Math.floor(Math.random() * 100) + 1;
let score = 10;

function checkGuess() {
    let guess = Number(document.getElementById("guess").value);
    let message = document.getElementById("message");

    if (!guess) {
        message.textContent = "Hatama numeru!";
        return;
    }

    if (guess === randomNumber) {
        message.textContent = "🎉 Los! Ita boot mnaan!";
        message.style.color = "lightgreen";
    } else {
        score--;
        document.getElementById("score").textContent = score;

        if (score <= 0) {
            message.textContent = "💀 Lakon ona! numeru: " + randomNumber;
            return;
        }

        if (guess > randomNumber) {
            message.textContent = "📉 Boot liu!";
        } else {
            message.textContent = "📈 Kiik liu!";
        }
    }
}

function restartGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    score = 10;
    document.getElementById("score").textContent = score;
    document.getElementById("message").textContent = "";
    document.getElementById("guess").value = "";
}