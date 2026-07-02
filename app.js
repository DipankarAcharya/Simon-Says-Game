let gameSeq=[];
let userSeq=[];

let btns=["yellow","red","purple","green"];
let started=false;
let level=0;

let h2=document.querySelector("h2");

/* 🔊 Sounds */
let bgMusic = new Audio("sounds/bg.mp3");
bgMusic.loop = true;
let wrongSound = new Audio("sounds/wrong.mp3");

// ✅ Load High Score from localStorage
let highScore = localStorage.getItem("highScore") || 0;

document.addEventListener("keypress", function(){
    if(started==false){
        console.log("Game is Started");
        started=true;

         // 🎵 start music
        bgMusic.currentTime = 0;
        bgMusic.play();  

    }

    levelUp();
});

function gameFlash(btn) {
    if (!btn) return;  // prevents crash

    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    }, 250);
}

function userFlash(btn) {
    btn.classList.add("userFlash"); // user = green
    setTimeout(function () {
        btn.classList.remove("userFlash");
    }, 500);
}

let allBtns = document.querySelectorAll(".btn");
function levelUp() {
    userSeq = [];
    level++;
    h2.innerText=`level ${level}`;

   let randIdx = Math.floor(Math.random() * btns.length);
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    //console.log(randIdx);
    //console.log(randColor);
    //console.log(randBtn);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

function checkAns(idx){
    console.log("Current level : ", level);
     idx = userSeq.length - 1;
    if(userSeq[idx]===gameSeq[idx]){
        //console.log("Same Value");
        if(gameSeq.length==userSeq.length){
            setTimeout(levelUp,1000);        }
    }
    else{
        console.log("Wrong input");
        
        // ✅ check & update high score
    if (level > highScore) {
        highScore = level;
        localStorage.setItem("highScore", highScore);
    }

    h2.innerHTML = `
        Game Over! Your Score was <b>${level}</b><br>
        Highest Score: <b>${highScore}</b><br>
        Press any key to restart
    `;

        // ⛔ stop background music
    bgMusic.pause();
    bgMusic.currentTime = 0;

        // 🔊 play sound
    wrongSound.currentTime = 0;
    wrongSound.play();

       // 🔴 add red screen effect
    document.body.classList.add("game-over");

    setTimeout(() => {
        document.body.classList.remove("game-over");
    }, 2000);
        reset();
    }
}

function btnPress(){
    console.log(this);
    let btn = this;

    userFlash(btn);

    userColor = btn.getAttribute("id");   
    userSeq.push(userColor);

    checkAns(userSeq.length-1);  // ✅ now this will run
}

allBtns.forEach(function(btn) {
    btn.addEventListener("click", btnPress);
});

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}