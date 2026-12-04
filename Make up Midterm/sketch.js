 // Name: Jayden G.
 // Project: Flappy Ball
 // Instructions: Click to start. Click to make the red ball jump.
 // Avoid the pipes and try to get the highest score!

let gameState = "title";

let ballY = 250;
let ballSpeed = 0;
let gravity = 0.2;

let pipes = [];
let pipeGap = 240;
let pipeWidth = 60;
let pipeSpeed = 5;

let score = 0;
let lastPipeTime = 0;
let countdownStart = 0;

function setup() {
  createCanvas(600, 500);
}

function draw() {
  background(135, 206, 235);

  drawClouds();

  if (gameState === "title") {
    drawTitle();
  }

  if (gameState === "countdown") {
    drawCountdown();
    drawBall();
  }

  if (gameState === "playing") {
    updateGame();
    drawPipes();
    drawBall();
    drawScore();
  }

  if (gameState === "gameover") {
    drawPipes();
    drawBall();
    drawGameOver();
  }
}

// Draw the player
function drawBall() {
  fill(255, 100, 115);
  noStroke();
  circle(150, ballY, 30);
}

// Draw background clouds
function drawClouds() {
  fill(255);
  noStroke();

  circle(100, 80, 40);
  circle(125, 70, 50);
  circle(150, 80, 40);

  circle(400, 130, 40);
  circle(425, 120, 50);
  circle(450, 130, 40);
}

// Title screen
function drawTitle() {
  fill(20, 50, 90);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);

  textSize(55);
  text("FLAPPY BALL", width / 2, 170);

  textSize(32);
  text("Click to play", width / 2, 250);

  textStyle(NORMAL);
  textSize(20);
  text("Click to jump and avoid the pipes!", width / 2, 310);
}

// Countdown
function drawCountdown() {
  let elapsed = millis() - countdownStart;
  let number = 3 - floor(elapsed / 1000);

  fill(20, 50, 90);
  textAlign(CENTER, CENTER);
  textSize(80);

  if (number > 0) {
    text(number, width / 2, height / 2);
  } else if (elapsed < 4000) {
    text("GO!", width / 2, height / 2);
  } else {
    gameState = "playing";
    lastPipeTime = millis();
  }
}

// Update the game
function updateGame() {
  ballSpeed = ballSpeed + gravity;
  ballY = ballY + ballSpeed;

  if (millis() - lastPipeTime > 2500) {
    addPipe();
    lastPipeTime = millis();
  }

  for (let p of pipes) {
    p.x = p.x - pipeSpeed;

    if (!p.passed && p.x + pipeWidth < 150) {
      p.passed = true;
      score = score + 1;
    }

    let hitsSide =
      165 > p.x &&
      135 < p.x + pipeWidth;

    let hitsOpening =
      ballY - 15 < p.gapTop ||
      ballY + 15 > p.gapBottom;

    if (hitsSide && hitsOpening) {
      gameState = "gameover";
    }
  }

  pipes = pipes.filter(p => p.x + pipeWidth > 0);

  if (ballY < 15 || ballY > height - 15) {
    gameState = "gameover";
  }
}

// Create obstacles
function addPipe() {
  let gapTop = random(40, 110);

  pipes.push({
    x: width,
    gapTop: gapTop,
    gapBottom: gapTop + pipeGap,
    passed: false
  });
}

// Draw obstacles
function drawPipes() {
  fill(115, 130, 150);
  noStroke();

  for (let p of pipes) {
    rect(p.x, 0, pipeWidth, p.gapTop);

    rect(
      p.x,
      p.gapBottom,
      pipeWidth,
      height - p.gapBottom
    );
  }
}

// Display score
function drawScore() {
  fill(20, 50, 90);
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  textSize(32);
  text("SCORE: " + score, 20, 20);
}

// Game Over screen
function drawGameOver() {
  fill(10, 35, 60, 180);
  rect(0, 0, width, height);

  fill(255);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);

  textSize(55);
  text("GAME OVER", width / 2, 190);

  textSize(35);
  text("SCORE: " + score, width / 2, 260);

  textStyle(NORMAL);
  textSize(25);
  text("Click to try again", width / 2, 330);
}

// Start the game
function startGame() {
  resetGame();
  gameState = "countdown";
  countdownStart = millis();
}

// Reset everything
function resetGame() {
  ballY = 250;
  ballSpeed = 0;
  pipes = [];
  score = 0;
}

// Mouse controls
function mousePressed() {
  if (gameState === "title") {
    startGame();
  } else if (gameState === "playing") {
    ballSpeed = -6;
  } else if (gameState === "gameover") {
    resetGame();
    gameState = "title";
  }
}
