function setup() {
  createCanvas(windowWidth, windowHeight);
  background(245); // light canvas background
}

function draw() {
  if (mouseIsPressed) {
    realisticBrush(mouseX, mouseY);
  }
}

function realisticBrush(x, y) {
  let baseSize = 30; // main brush size
  let bristleCount = 30; // number of small bristles
  let colorShade = color(50, random(80, 150), random(150, 255), 180);

  noStroke();
  for (let i = 0; i < bristleCount; i++) {
    // Spread bristles randomly within the brush area
    let angle = random(TWO_PI);
    let radius = random(baseSize/2);
    let offsetX = cos(angle) * radius;
    let offsetY = sin(angle) * radius;

    let dotSize = random(2, 5); // bristle size
    fill(red(colorShade) + random(-20, 20),
         green(colorShade) + random(-20, 20),
         blue(colorShade) + random(-20, 20),
         180);
    ellipse(x + offsetX, y + offsetY, dotSize, dotSize);
  }
}
