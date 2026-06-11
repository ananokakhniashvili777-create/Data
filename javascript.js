// საწყისი ცვლადები
let score = 10;
let currentLevel = "Easy"; // "Easy" ან "Medium"
let numSquares = 3;
let colors = [];
let pickedColor;
let gameOver = false;

// DOM ელემენტები
const rgbDisplay = document.getElementById("rgb-display");
const scoreDisplay = document.getElementById("score-display");
const levelDisplay = document.getElementById("level-display");
const messageDisplay = document.getElementById("message");
const container = document.getElementById("container");
const resetBtn = document.getElementById("reset-btn");

// თამაშის ინიციალიზაცია
init();

function init() {
    setupSquares();
    reset();
}

// ფერების კვადრატების შექმნა და კლიკზე ლოგიკა
function setupSquares() {
    container.innerHTML = ""; // ვასუფთავებთ კონტეინერს
    
    for (let i = 0; i < numSquares; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        container.appendChild(square);

        // კლიკის ივენთი თითოეულ კვადრატზე
        square.addEventListener("click", function() {
            if (gameOver) return;

            let clickedColor = this.style.backgroundColor;

            // თუ გამოიცნო
            if (clickedColor === pickedColor) {
                messageDisplay.innerText = "სწორია! 🎉";
                messageDisplay.style.color = "#2ecc71";
                changeColors(clickedColor);
                updateScore(true);
                
                // მცირე პაუზა შემდეგ რაუნდამდე, რომ იუზერმა დაინახოს სწორი ფერი
                setTimeout(reset, 1000);
            } else {
                // თუ ვერ გამოიცნო
                this.style.opacity = "0"; // კვადრატი ქრება
                messageDisplay.innerText = "ცადე თავიდან! ❌";
                messageDisplay.style.color = "#e74c3c";
                updateScore(false);
            }
        });
    }
}

// ქულების და დონეების მართვა
function updateScore(isCorrect) {
    if (currentLevel === "Easy") {
        if (isCorrect) {
            score += 10;
        } else {
            score -= 5;
        }
    } else if (currentLevel === "Medium") {
        if (isCorrect) {
            score += 15;
        } else {
            score -= 10;
        }
    }

    // დონის შემოწმება ქულების მიხედვით
    if (score >= 30 && currentLevel === "Easy") {
        currentLevel = "Medium";
        numSquares = 6;
        setupSquares(); // კვადრატების რაოდენობის გაზრდა
    } else if (score < 30 && currentLevel === "Medium") {
        // თუ ქულა ისევ ჩამოსცდა 30-ს, ბრუნდება Easy-ზე
        currentLevel = "Easy";
        numSquares = 3;
        setupSquares();
    }

    // წაგების შემოწმება (თუ ქულა 0-ზე ნაკლებია)
    if (score < 0) {
        score = 0;
        gameOver = true;
        messageDisplay.innerText = "თამაში დასრულდა! თქვენ წააგეთ. 💀";
        messageDisplay.style.color = "#e74c3c";
    }

    // ეკრანზე ასახვა
    scoreDisplay.innerText = "ქულა: " + score;
    levelDisplay.innerText = "დონე: " + currentLevel;
}

// თამაშის რესეტი (ახალი რაუნდი)
function reset() {
    if (gameOver) return;

    colors = generateRandomColors(numSquares);
    pickedColor = pickColor();
    rgbDisplay.innerText = pickedColor.toUpperCase();
    messageDisplay.innerText = "აირჩიე სწორი ფერი!";
    messageDisplay.style.color = "white";

    const squares = document.querySelectorAll(".square");
    for (let i = 0; i < squares.length; i++) {
        if (colors[i]) {
            squares[i].style.display = "block";
            squares[i].style.opacity = "1";
            squares[i].style.backgroundColor = colors[i];
        } else {
            squares[i].style.display = "none";
        }
    }
}

// რესეტ ღილაკზე სრული თავიდან დაწყება (ქულების განულება)
resetBtn.addEventListener("click", function() {
    score = 10;
    currentLevel = "Easy";
    numSquares = 3;
    gameOver = false;
    setupSquares();
    reset();
    scoreDisplay.innerText = "ქულა: " + score;
    levelDisplay.innerText = "დონე: " + currentLevel;
});

// კვადრატების გაფერადება სწორ ფერად მოგებისას
function changeColors(color) {
    const squares = document.querySelectorAll(".square");
    squares.forEach(square => {
        square.style.opacity = "1";
        square.style.backgroundColor = color;
    });
}

// რენდომ ფერის არჩევა მასივიდან
function pickColor() {
    let random = Math.floor(Math.random() * colors.length);
    return colors[random];
}

// მასივის შევსება რენდომ ფერებით
function generateRandomColors(num) {
    let arr = [];
    for (let i = 0; i < num; i++) {
        arr.push(randomColor());
    }
    return arr;
}

// ერთი რენდომ RGB ფერის გენერაცია
function randomColor() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}