const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");
const cloud = document.getElementById("cloud");
const scoreDisplay = document.getElementById("score");

let isJumping = false;
let score = 0;
let isGameOver = false;

// Gerak cactus
function moveCactus() {
  let cactusPos = 1000;
  const interval = setInterval(() => {
    if (isGameOver) return clearInterval(interval);
    cactusPos -= 10;
    cactus.style.right = cactusPos + "px";

    if (cactusPos < -20) cactusPos = 1000;

    // Deteksi tabrakan
    const dinoTop = parseInt(window.getComputedStyle(dino).getPropertyValue("top"));
    if (cactusPos > 30 && cactusPos < 70 && dinoTop > 200) {
      alert("Game Over!\nScore: " + score);
      isGameOver = true;
      window.location.reload();
    }
  }, 30);
}

// Gerak cloud
function moveCloud() {
  let cloudPos = 0;
  const interval = setInterval(() => {
    if (isGameOver) return clearInterval(interval);
    cloudPos += 2;
    cloud.style.left = cloudPos + "px";
    if (cloudPos > window.innerWidth) cloudPos = -60;
  }, 60);
}

// Loncat
function jump() {
  if (isJumping || isGameOver) return;
  isJumping = true;
  let jumpHeight = 0;
  const upInterval = setInterval(() => {
    if (jumpHeight >= 150) {
      clearInterval(upInterval);
      const downInterval = setInterval(() => {
        if (jumpHeight <= 0) {
          clearInterval(downInterval);
          isJumping = false;
        } else {
          jumpHeight -= 5;
          dino.style.bottom = jumpHeight + "px";
        }
      }, 20);
    } else {
      jumpHeight += 5;
      dino.style.bottom = jumpHeight + "px";
    }
  }, 20);
}

// Score
function startScoreCounter() {
  const scoreInterval = setInterval(() => {
    if (isGameOver) return clearInterval(scoreInterval);
    score++;
    scoreDisplay.textContent = score;
  }, 100);
}

// Edit score
function editScore() {
  const newScore = prompt("Masukkan skor baru:", score);
  const num = parseInt(newScore);
  if (!isNaN(num)) {
    score = num;
    scoreDisplay.textContent = score;
  }
}

// Control
document.addEventListener("keydown", function (e) {
  if (e.code === "Space") jump();
});

// Start
moveCactus();
moveCloud();
startScoreCounter();
