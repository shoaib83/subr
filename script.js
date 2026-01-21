const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const lanes = [60, 160, 260]; // 3 lanes
let currentLane = 1;

let speed = 4;
let score = 0;
let gameOver = false;

// Player
const player = {
  x: lanes[currentLane] - 20,
  y: 480,
  w: 40,
  h: 60
};

// Images
const playerImg = new Image();
playerImg.src = "assets/images/player.svg";

const obstacleImg = new Image();
obstacleImg.src = "assets/images/obstacle.svg";

// Obstacles
let obstacles = [];

function spawnObstacle() {
  const lane = Math.floor(Math.random() * 3);
  obstacles.push({
    x: lanes[lane] - 20,
    y: -60,
    w: 40,
    h: 60
  });
}

setInterval(spawnObstacle, 1200);

// Controls
document.getElementById("left").onclick = () => {
  if (currentLane > 0) currentLane--;
};

document.getElementById("right").onclick = () => {
  if (currentLane < 2) currentLane++;
};

document.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft" && currentLane > 0) currentLane--;
  if (e.key === "ArrowRight" && currentLane < 2) currentLane++;
});

function collide(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

function update() {
  if (gameOver) return;

  player.x = lanes[currentLane] - player.w / 2;

  obstacles.forEach(o => o.y += speed);

  obstacles.forEach(o => {
    if (collide(player, o)) {
      gameOver = true;
      alert("Game Over!\nScore: " + score);
      location.reload();
    }
  });

  score++;
  if (score % 300 === 0) speed++;

  document.getElementById("score").innerText = score;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // road lines
  ctx.strokeStyle = "white";
  ctx.setLineDash([20, 20]);
  ctx.beginPath();
  ctx.moveTo(120, 0);
  ctx.lineTo(120, 600);
  ctx.moveTo(240, 0);
  ctx.lineTo(240, 600);
  ctx.stroke();

  ctx.setLineDash([]);

  ctx.drawImage(playerImg, player.x, player.y, player.w, player.h);

  obstacles.forEach(o =>
    ctx.drawImage(obstacleImg, o.x, o.y, o.w, o.h)
  );
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

// Start only after image load (NO BUG)
playerImg.onload = () => {
  loop();
};
