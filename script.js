let level = "easy";
let score = 0;
let correctColor = "";
let rows = 1;

const board = document.getElementById("board");
const colorDisplay = document.getElementById("colorDisplay");
const scoreDisplay = document.getElementById("score");

function setLevel(selectedLevel) {
    level = selectedLevel;

    if (level === "easy") rows = 1;
    if (level === "medium") rows = 2;
    if (level === "hard") rows = 3;

    generateGame();
}

function generateGame() {
    board.innerHTML = "";

    board.style.gridTemplateColumns = "repeat(3, 100px)";
    board.style.gridTemplateRows = `repeat(${rows}, 100px)`;

    let totalCards = rows * 3;
    let colors = [];

    for (let i = 0; i < totalCards; i++) {
        let color = randomColor();
        colors.push(color);
    }

    correctColor = colors[Math.floor(Math.random() * colors.length)];

    // rgb ან hex ფორმატი
    if (Math.random() > 0.5) {
        colorDisplay.textContent = correctColor;
    } else {
        colorDisplay.textContent = rgbToHex(correctColor);
    }

    colors.forEach(color => {
        let card = document.createElement("div");
        card.classList.add("card");
        card.style.backgroundColor = color;

        card.addEventListener("click", function() {
            checkColor(color);
        });

        board.appendChild(card);
    });
}

function checkColor(selectedColor) {
    if (selectedColor === correctColor) {
        alert("Success! 🎉");

        if (level === "easy") score += 10;
        if (level === "medium") score += 20;
        if (level === "hard") score += 30;

        scoreDisplay.textContent = score;
        generateGame();
    } else {
        alert("Wrong! ❌");

        if (level === "easy") score -= 5;
        if (level === "medium") score -= 10;
        if (level === "hard") score -= 15;

        scoreDisplay.textContent = score;
    }
}

function randomColor() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function rgbToHex(rgb) {
    let result = rgb.match(/\d+/g);
    return "#" + result.map(x => {
        let hex = parseInt(x).toString(16);
        return hex.length === 1 ? "0" + hex : hex;
    }).join("");
}

// start game
generateGame();