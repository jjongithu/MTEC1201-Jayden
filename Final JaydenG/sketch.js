
/*
Name: Jayden G.
Title: Christmas Clouds "Prototype"
Description: Catch falling snowballs with a bucket!
*/

let bucket1;
let cloud1;

let snowballs = [];

let score = 0;
let lives = 3;
let gameState = "start";

// Bucket class
class Bucket {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.w = 100;
    this.h = 65;
    this.speed = 11;
  }

  display() {
    fill(180);
    stroke(255);
    strokeWeight(3);

    quad(
      this.x, this.y,
      this.x + this.w, this.y,
      this.x + 85, this.y + this.h,
      this.x + 15, this.y + this.h
    );
  }

  move() {
    if (keyIsDown(LEFT_ARROW)) {
      this.x -= this.speed;
    }

    if (keyIsDown(RIGHT_ARROW)) {
      this.x += this.speed;
    }

    this.x = constrain(this.x, 0, width - this.w);
  }
}

// Cloud class
class Cloud {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.speed = 3;
    this.direction = 1;
  }

  display() {
    fill(255);
    noStroke();

    ellipse(this.x, this.y, 50, 40);
    ellipse(this.x + 25, this.y - 15, 50, 50);
    ellipse(this.x + 50, this.y, 55, 40);
    ellipse(this.x + 25, this.y + 10, 65, 35);
  }

  move() {
    this.x += this.speed * this.direction;

    // Turn around immediately at the edges
    if (this.x >= width - 60) {
      this.x = width - 60;
      this.direction = -1;
    }

    if (this.x <= 10) {
      this.x = 10;
      this.direction = 1;
    }
  }
}

// Snowball class
class Snowball {
  constructor(cloud, speed) {
    this.cloud = cloud;
    this.speed = speed;
    this.reset(true);
  }

  reset(firstTime) {
    // Choose a new horizontal position from the cloud
    this.x = random(this.cloud.x, this.cloud.x + 45);

    if (firstTime) {
      this.y = random(-height, this.cloud.y + 20);
    } else {
      this.y = this.cloud.y + 20;
    }
  }

  move() {
    // Only change the vertical position
    this.y += this.speed;
  }

  display() {
    noStroke();

    fill(220);
    ellipse(this.x, this.y, 15, 15);

    fill(255);
    ellipse(this.x - 3, this.y - 3, 5, 5);
  }

  checkCatch() {
    if (
      this.y + 7 >= bucket1.y &&
      this.y - 7 <= bucket1.y + bucket1.h &&
      this.x >= bucket1.x + 10 &&
      this.x <= bucket1.x + bucket1.w - 10
    ) {
      score++;
      this.reset(false);
    } 
    else if (this.y > height) {
      lives--;
      this.reset(false);
    }
  }
}

// Setup
function setup() {
  createCanvas(800, 600);

  bucket1 = new Bucket(width / 2 - 50, height - 100);
  cloud1 = new Cloud(width / 2 - 25, 100);

  for (let i = 0; i < 12; i++) {
    snowballs.push(new Snowball(cloud1, 2.4));
  }
}

// Draw
function draw() {
  background(15, 35, 75);

  // Snowy ground
  noStroke();
  fill(220, 235, 245);
  ellipse(width / 2, height + 45, width * 1.5, 130);

  // Background snowflakes
  fill(255);
  for (let i = 0; i < 35; i++) {
    circle((i * 83) % width, (i * 47) % height, 3);
  }

  cloud1.display();

  // Start screen
  if (gameState == "start") {
    fill(255);
    textAlign(CENTER);
    textSize(45);
    text("Christmas Clouds", width / 2, height / 2 - 40);

    textSize(22);
    text("Press SPACE to start", width / 2, height / 2 + 20);
    return;
  }

  // Game over screen
  if (gameState == "over") {
    fill(255);
    textAlign(CENTER);
    textSize(45);
    text("Game Over!", width / 2, height / 2 - 40);

    textSize(25);
    text("Final Score: " + score, width / 2, height / 2 + 5);

    textSize(20);
    text("Press R to restart", width / 2, height / 2 + 50);
    return;
  }

  // Move cloud
  cloud1.move();

  // Snowballs
  for (let i = 0; i < snowballs.length; i++) {
    snowballs[i].move();
    snowballs[i].checkCatch();
    snowballs[i].display();
  }

  // Bucket
  bucket1.move();
  bucket1.display();

  // Score
  fill(255);
  textAlign(LEFT);
  textSize(25);
  text("Score: " + score, 25, 40);

  // Lives
  fill(255, 50, 80);
  textSize(30);
  text("♥ ".repeat(lives), 25, 80);

  if (lives <= 0) {
    gameState = "over";
  }
}

// Keyboard controls
function keyPressed() {
  if (key == " " && gameState == "start") {
    gameState = "playing";
  }

  if ((key == "r" || key == "R") && gameState == "over") {
    score = 0;
    lives = 3;

    bucket1.x = width / 2 - 50;
    cloud1.x = width / 2 - 25;
    cloud1.direction = 1;

    for (let i = 0; i < snowballs.length; i++) {
      snowballs[i].reset(true);
    }

    gameState = "playing";
  }
}

