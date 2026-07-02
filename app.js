let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];
let started = false;
let level = 0;

let h2 = document.querySelector("h2");

/* 🔊 Sounds */
let bgMusic = new Audio("sounds/bg.mp3");
bgMusic.loop = true;

let wrongSound = new Audio("sounds/wrong.mp3");

// ✅ Load High Score from localStorage
let highScore = localStorage.getItem("highScore") || 0;

// ================= START GAME =================
function startGame() {
    if (!started) {
        console.log("Game is Started");
        started = true;

        // 🎵 Start music
        bgMusic.currentTime = 0;
        bgMusic.play();

        levelUp();
    }
}

// 💻 Desktop support
document.addEventListener("keypress", startGame);

// 📱 Mobile support
document.addEventListener("touchstart", startGame);

// ================= FLASH EFFECTS =================
function gameFlash(btn) {
    if (!btn) return;

    btn.classList.add("flash");

    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

function userFlash(btn) {
    btn.classList.add("userFlash");

    setTimeout(function () {
        btn.classList.remove("userFlash");
    }, 500);
}

// ================= LEVEL UP =================
function levelUp() {
    userSeq = [];
    level++;

    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * btns.length);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);

    gameSeq.push(randColor);

    console.log(gameSeq);

    gameFlash(randBtn);
}

// ================= CHECK ANSWER =================
function checkAns() {
    let idx = userSeq.length - 1;

    if (userSeq[idx] === gameSeq[idx]) {

        if (gameSeq.length === userSeq.length) {
            setTimeout(levelUp, 1000);
        }

    } else {

        console.log("Wrong input");

        // ✅ Update High Score
        if (level > highScore) {
            highScore = level;
            localStorage.setItem("highScore", highScore);
        }

        h2.innerHTML = `
            Game Over! Your Score was <b>${level}</b><br>
            Highest Score: <b>${highScore}</b><br>
            Tap the screen or press any key to restart
        `;

        // ⛔ Stop music
        bgMusic.pause();
        bgMusic.currentTime = 0;

        // 🔊 Play wrong sound
        wrongSound.currentTime = 0;
        wrongSound.play();

        // 🔴 Red flash effect
        document.body.classList.add("game-over");

        setTimeout(() => {
            document.body.classList.remove("game-over");
        }, 2000);

        reset();
    }
}

// ================= BUTTON PRESS =================
function btnPress() {
    let btn = this;

    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    console.log(userSeq);

    checkAns();
}

let allBtns = document.querySelectorAll(".btn");

allBtns.forEach(function (btn) {
    btn.addEventListener("click", btnPress);
});

// ================= RESET GAME =================
function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}