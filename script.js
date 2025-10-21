const startScreen = document.getElementById("startScreen");
const startBtn = document.getElementById("startBtn");
const gameScreen = document.getElementById("gameScreen");
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 400;
canvas.height = 500;

let score = 0;
let gameRunning = false;

// Элементтер
let paddle = { x: 160, y: 460, width: 80, height: 10, speed: 20 };
let ball = { x: 200, y: 0, radius: 10, speed: 1.5 }; // 👈 баяу шарик

// Батырма басылғанда ойын басталады
startBtn.addEventListener("click", () => {
  startScreen.style.display = "none";
  gameScreen.style.display = "block";
  gameRunning = true;
  draw();
});

function drawPaddle() {
  ctx.fillStyle = "#00FF66";
  ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
}

function drawBall() {
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  ctx.fillStyle = "#FF4444";
  ctx.fill();
  ctx.closePath();
}

function moveBall() {
  ball.y += ball.speed;

  // Доп төмен түсіп кетсе — ойын бітеді
  if (ball.y + ball.radius > canvas.height) {
    alert("Ойын аяқталды! Ұпай: " + score);
    document.location.reload();
  }

  // Платформаға соғылса — ұпай қосылады
  if (
    ball.y + ball.radius > paddle.y &&
    ball.x > paddle.x &&
    ball.x < paddle.x + paddle.width
  ) {
    ball.y = 0;
    ball.x = Math.random() * canvas.width;
    score++;
    document.getElementById("score").textContent = "Ұпай: " + score;
  }
}

function draw() {
  if (!gameRunning) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawPaddle();
  drawBall();
  moveBall();
  requestAnimationFrame(draw);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" && paddle.x > 0) {
    paddle.x -= paddle.speed;
  } else if (e.key === "ArrowRight" && paddle.x < canvas.width - paddle.width) {
    paddle.x += paddle.speed;
  }
});