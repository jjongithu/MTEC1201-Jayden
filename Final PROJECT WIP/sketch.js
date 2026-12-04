// Name: Jayden G.
// Title: Christmas Clouds "Prototype"
// Description: Three Christmas-colored clouds moving across a dark blue sky.

let cloud1X = 50;
let cloud2X = 250;
let cloud3X = 450;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  // Dark blue background
  background(10, 20, 65);

  // Move clouds to the right
  cloud1X = cloud1X + 1;
  cloud2X = cloud2X + 1;
  cloud3X = cloud3X + 1;

  // Reset clouds when they leave the screen
  if (cloud1X > width + 50) {
    cloud1X = -50;
  }

  if (cloud2X > width + 50) {
    cloud2X = -50;
  }

  if (cloud3X > width + 50) {
    cloud3X = -50;
  }

  // Three main clouds
  drawCloud(cloud1X, 200, "red");
  drawCloud(cloud2X, 280, "green");
  drawCloud(cloud3X, 150, "white");

  // Smaller hovering clouds
  drawCloud(cloud1X + 10, 145, "white");
  drawCloud(cloud3X + 15, 95, "red");
}

// Function to draw a cloud
function drawCloud(x, y, colorName) {
  noStroke();

  if (colorName == "red") {
    fill(190, 30, 45);
  } else if (colorName == "green") {
    fill(20, 130, 65);
  } else {
    fill(255);
  }

  ellipse(x, y, 50, 40);
  ellipse(x + 25, y - 15, 50, 50);
  ellipse(x + 50, y, 55, 40);
  ellipse(x + 25, y + 10, 65, 35);
}
