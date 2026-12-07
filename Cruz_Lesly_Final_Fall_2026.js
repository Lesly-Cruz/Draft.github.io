var flowerImgs = [];
var flowerStep = 0;
var savedX = [];
var savedY = [];
var gameState = "OPENING";
let cursorImg;
var petalImgs = [];
var currentStep = 0;

function preload() {
cursorImg = loadImage("Needlecopy.png");
  for (var i = 0; i < 9; i++) {
    petalImgs[i] = loadImage("step" + (i + 1) + ".png");
  }
  for (var j = 0; j < 6; j++) {
  flowerImgs[j] = loadImage("flower" + (j + 1) + ".png");
}
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
  imageMode(CENTER);
}
 
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  if (gameState === "OPENING") {
    cursor();
    drawStartCard();
  } else if (gameState === "THREAD") {
    threadStage();
  } else if (gameState === "TIE") {
    tieStage();
  } else if (gameState === "PATA") {
    pataStage();
  } else if (gameState === "ADD") {
    cursor();
    addPetalsCard();
  } else if (gameState === "BACKSTITCH") {
    backstitchStage();
  } else if (gameState === "END") {
    cursor();
    drawEndCard();
  }

    if (gameState === "TIE" || gameState === "PATA" || gameState === "BACKSTITCH") {
    noCursor();

    var needleH = 150;
    var needleW = needleH * (cursorImg.width / cursorImg.height);

    var drawX = mouseX - (needleW * 0.15);
    var drawY = mouseY - (needleH * 0.49);

    image(cursorImg, drawX, drawY, needleW, needleH);
  }
}

function drawStartCard() {
  background(245, 235, 220);
  fill(180, 40, 60);
  textSize(min(width, height) * 0.05);
  text("TENANGO EMBROIDERY", width / 2, height * 0.25);

  fill(40);
  textSize(min(width, height) * 0.028);
  text(
    "This is where you'll be learning how to do Mexican embroidery. For today's lesson, I will teach you how to do a Tenango-style embroidery flower that originated in Hidalgo, Mexico. We'll use a stitch called la pata del gallo.",
    width * 0.1,
    height * 0.35,
    width * 0.8,
    height * 0.3
  );

  fill(180, 40, 60);
  text("Click anywhere to start", width / 2, height * 0.8);
}


function threadStage() {
  background(245, 235, 220);
  cursor(); 
  var bigH = min(width, height) * 0.65;
  var bigW = bigH * (cursorImg.width / cursorImg.height);
  var centerX = width * 0.5;
  var centerY = height * 0.52;
  image(cursorImg, centerX, centerY, bigW, bigH);

  var eyeX = centerX - (bigW * 0.12);
  var eyeY = centerY - (bigH * 0.33);
  noFill();
  stroke(255, 180, 0);
  strokeWeight(4);
  circle(eyeX, eyeY, 45);

  stroke(210, 30, 70);
  strokeWeight(6);
  line(width * 0.15, height * 0.88, mouseX, mouseY);

  noStroke();
  fill(40);
  textSize(min(width, height) * 0.03);
  text("Step 1: Guide the thread through the eye of the needle!", width / 2, 50, width * 0.85);

  
  if (dist(eyeX, eyeY, mouseX, mouseY) < 30) {
    gameState = "TIE";
  }
}

function tieStage() {
  background(245, 235, 220);
  noStroke();
  fill(40);
  textSize(22);
  text("Now your needle is ready to stitch.", width / 2, 80);
}

function pataStage() {
  background(245, 235, 220);

  var imgH = min(width, height) * 0.65;
  var imgW = imgH * (petalImgs[currentStep].width / petalImgs[currentStep].height);
  image(petalImgs[currentStep], width / 2, height * 0.52, imgW, imgH);

  var dotX = [
    width * 0.45, 
    width * 0.55, 
    width * 0.44, 
    width * 0.56, 
    width * 0.44, 
    width * 0.56, 
    width * 0.45, 
    width * 0.55  
  ];
  var dotY = [
    height * 0.32,
    height * 0.32,
    height * 0.38,
    height * 0.43,
    height * 0.48,
    height * 0.53,
    height * 0.58,
    height * 0.65
  ];

 
  var needleH = 150;
  var needleW = needleH * (cursorImg.width / cursorImg.height);
  var eyeX = mouseX - (needleW * 0.27);
  var eyeY = mouseY - (needleH * 0.82);

  stroke(210, 30, 70);
  strokeWeight(4);
  line(dotX[currentStep], dotY[currentStep], eyeX, eyeY);

  
  noStroke();
  fill(255, 180, 0, 200);
  circle(dotX[currentStep], dotY[currentStep], 30);

  
  fill(40);
  textSize(20);
  text("La Pata del Gallo: Click the yellow dot to make the next stitch (" + (currentStep + 1) + "/8)", width / 2, 50);
}

function addPetalsCard() {
  background(245, 235, 220);

  // Draw the current multi-petal flower frame
  var fH = min(width, height) * 0.65;
  var fW = fH * (flowerImgs[flowerStep].width / flowerImgs[flowerStep].height);
  image(flowerImgs[flowerStep], width / 2, height * 0.54, fW, fH);

  // Target dots placed over the 5 remaining blank petals in order
  var petalDotX = [
    width * 0.62, 
    width * 0.38, 
    width * 0.60, 
    width * 0.39, 
    width * 0.59 
  ];
  var petalDotY = [
    height * 0.52,
    height * 0.52,
    height * 0.64,
    height * 0.42,
    height * 0.41
  ];

  
  if (flowerStep < petalDotX.length) {
    noStroke();
    fill(255, 180, 0, 210);
    circle(petalDotX[flowerStep], petalDotY[flowerStep], 35);
  }

  noStroke();
  fill(40);
  textSize(min(width, height) * 0.028);
  text(
    "Now we will repeat this step for how many petals we want. For this project we will aim for 8 (" + flowerStep + "/5)",
    width * 0.1,
    30,
    width * 0.8,
    70
  );
}



function backstitchStage() {
  background(245, 235, 220);

  noStroke();
  fill(210, 30, 70);
  circle(width * 0.5, height * 0.3, 120);

  var stemX = [width * 0.5, width * 0.5, width * 0.5, width * 0.5];
  var stemY = [height * 0.42, height * 0.52, height * 0.62, height * 0.72];

  stroke(40, 140, 60);
  strokeWeight(5);
  for (var i = 0; i < savedX.length - 1; i++) {
    line(savedX[i], savedY[i], savedX[i + 1], savedY[i + 1]);
  }

  var needleH = 150;
  var needleW = needleH * (cursorImg.width / cursorImg.height);
  var eyeX = mouseX - (needleW * 0.27);
  var eyeY = mouseY - (needleH * 0.82);
  if (savedX.length > 0) {
    line(savedX[savedX.length - 1], savedY[savedY.length - 1], eyeX, eyeY);
  }

 
  if (currentStep < stemX.length) {
    noStroke();
    fill(255, 180, 0);
    circle(stemX[currentStep], stemY[currentStep], 30);
  }

  noStroke();
  fill(40);
  textSize(20);
  text("Finish off with a backstitch along the stem!", width / 2, 50);
}

function drawEndCard() {
  background(245, 235, 220);
  noStroke();
  fill(180, 40, 60);
  textSize(min(width, height) * 0.04);
  text("Congratulations! You have now made a flower :)", width * 0.1, height * 0.35, width * 0.8, height * 0.2);

  fill(40);
  textSize(20);
  text("Click anywhere to play again", width / 2, height * 0.65);
}

function mousePressed() {
  if (gameState === "OPENING") {
    gameState = "THREAD";

  } else if (gameState === "TIE") {
    // stitsch
    currentStep = 0;
    gameState = "PATA";

  } else if (gameState === "PATA") {
    // Same target dot positions as in pataStage()
    var dotX = [
      width * 0.45, width * 0.55, width * 0.44, width * 0.56,
      width * 0.44, width * 0.56, width * 0.45, width * 0.55
    ];
    var dotY = [
      height * 0.32, height * 0.32, height * 0.38, height * 0.43,
      height * 0.48, height * 0.53, height * 0.58, height * 0.65
    ];

  
    if (dist(dotX[currentStep], dotY[currentStep], mouseX, mouseY) < 35) {
      currentStep++;
      
      if (currentStep >= 8) {
        gameState = "ADD";
      }
 

   } else if (gameState === "ADD") {
    var petalDotX = [width * 0.62, width * 0.38, width * 0.60, width * 0.39, width * 0.59];
    var petalDotY = [height * 0.52, height * 0.52, height * 0.64, height * 0.42, height * 0.41];

    if (dist(petalDotX[flowerStep], petalDotY[flowerStep], mouseX, mouseY) < 40) {
      flowerStep++;
      // Once all 8 petals are filled (showing flower6.png), move to the stem backstitch!
      if (flowerStep >= 5) {
        savedX = [width * 0.5];
        savedY = [height * 0.55];
        currentStep = 1;
        gameState = "BACKSTITCH";
      }
    }




} else if (gameState === "BACKSTITCH") {
    var stemX = [width * 0.5, width * 0.5, width * 0.5, width * 0.5];
    var stemY = [height * 0.42, height * 0.52, height * 0.62, height * 0.72];

   
    if (dist(stemX[currentStep], stemY[currentStep], mouseX, mouseY) < 35) {
      savedX.push(stemX[currentStep]);
      savedY.push(stemY[currentStep]);
      currentStep++;
      if (currentStep >= stemX.length) {
        gameState = "END";
      }
    }

 var flowerImgs = [];
var flowerStep = 0;
var savedX = [];
var savedY = [];
var gameState = "OPENING";
let cursorImg;
var petalImgs = [];
var currentStep = 0;

function preload() {
cursorImg = loadImage("Needlecopy.png");
  for (var i = 0; i < 9; i++) {
    petalImgs[i] = loadImage("step" + (i + 1) + ".png");
  }
  for (var j = 0; j < 6; j++) {
  flowerImgs[j] = loadImage("flower" + (j + 1) + ".png");
}
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
  imageMode(CENTER);
}
 
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  if (gameState === "OPENING") {
    cursor();
    drawStartCard();
  } else if (gameState === "THREAD") {
    threadStage();
  } else if (gameState === "TIE") {
    tieStage();
  } else if (gameState === "PATA") {
    pataStage();
  } else if (gameState === "ADD") {
    cursor();
    addPetalsCard();
  } else if (gameState === "BACKSTITCH") {
    backstitchStage();
  } else if (gameState === "END") {
    cursor();
    drawEndCard();
  }

    if (gameState === "TIE" || gameState === "PATA" || gameState === "BACKSTITCH") {
    noCursor();

    var needleH = 150;
    var needleW = needleH * (cursorImg.width / cursorImg.height);

    var drawX = mouseX - (needleW * 0.15);
    var drawY = mouseY - (needleH * 0.49);

    image(cursorImg, drawX, drawY, needleW, needleH);
  }
}

function drawStartCard() {
  background(245, 235, 220);
  fill(180, 40, 60);
  textSize(min(width, height) * 0.05);
  text("TENANGO EMBROIDERY", width / 2, height * 0.25);

  fill(40);
  textSize(min(width, height) * 0.028);
  text(
    "This is where you'll be learning how to do Mexican embroidery. For today's lesson, I will teach you how to do a Tenango-style embroidery flower that originated in Hidalgo, Mexico. We'll use a stitch called la pata del gallo.",
    width * 0.1,
    height * 0.35,
    width * 0.8,
    height * 0.3
  );

  fill(180, 40, 60);
  text("Click anywhere to start", width / 2, height * 0.8);
}


function threadStage() {
  background(245, 235, 220);
  cursor(); 
  var bigH = min(width, height) * 0.65;
  var bigW = bigH * (cursorImg.width / cursorImg.height);
  var centerX = width * 0.5;
  var centerY = height * 0.52;
  image(cursorImg, centerX, centerY, bigW, bigH);

  var eyeX = centerX - (bigW * 0.12);
  var eyeY = centerY - (bigH * 0.33);
  noFill();
  stroke(255, 180, 0);
  strokeWeight(4);
  circle(eyeX, eyeY, 45);

  stroke(210, 30, 70);
  strokeWeight(6);
  line(width * 0.15, height * 0.88, mouseX, mouseY);

  noStroke();
  fill(40);
  textSize(min(width, height) * 0.03);
  text("Step 1: Guide the thread through the eye of the needle!", width / 2, 50, width * 0.85);

  
  if (dist(eyeX, eyeY, mouseX, mouseY) < 30) {
    gameState = "TIE";
  }
}

function tieStage() {
  background(245, 235, 220);
  noStroke();
  fill(40);
  textSize(22);
  text("Now your needle is ready to stitch.", width / 2, 80);
}

function pataStage() {
  background(245, 235, 220);

  var imgH = min(width, height) * 0.65;
  var imgW = imgH * (petalImgs[currentStep].width / petalImgs[currentStep].height);
  image(petalImgs[currentStep], width / 2, height * 0.52, imgW, imgH);

  var dotX = [
    width * 0.45, 
    width * 0.55, 
    width * 0.44, 
    width * 0.56, 
    width * 0.44, 
    width * 0.56, 
    width * 0.45, 
    width * 0.55  
  ];
  var dotY = [
    height * 0.32,
    height * 0.32,
    height * 0.38,
    height * 0.43,
    height * 0.48,
    height * 0.53,
    height * 0.58,
    height * 0.65
  ];

 
  var needleH = 150;
  var needleW = needleH * (cursorImg.width / cursorImg.height);
  var eyeX = mouseX - (needleW * 0.27);
  var eyeY = mouseY - (needleH * 0.82);

  stroke(210, 30, 70);
  strokeWeight(4);
  line(dotX[currentStep], dotY[currentStep], eyeX, eyeY);

  
  noStroke();
  fill(255, 180, 0, 200);
  circle(dotX[currentStep], dotY[currentStep], 30);

  
  fill(40);
  textSize(20);
  text("La Pata del Gallo: Click the yellow dot to make the next stitch (" + (currentStep + 1) + "/8)", width / 2, 50);
}

function addPetalsCard() {
  background(245, 235, 220);

  // Draw the current multi-petal flower frame
  var fH = min(width, height) * 0.65;
  var fW = fH * (flowerImgs[flowerStep].width / flowerImgs[flowerStep].height);
  image(flowerImgs[flowerStep], width / 2, height * 0.54, fW, fH);

  // Target dots placed over the 5 remaining blank petals in order
  var petalDotX = [
    width * 0.62, 
    width * 0.38, 
    width * 0.60, 
    width * 0.39, 
    width * 0.59 
  ];
  var petalDotY = [
    height * 0.52,
    height * 0.52,
    height * 0.64,
    height * 0.42,
    height * 0.41
  ];

  
  if (flowerStep < petalDotX.length) {
    noStroke();
    fill(255, 180, 0, 210);
    circle(petalDotX[flowerStep], petalDotY[flowerStep], 35);
  }

  noStroke();
  fill(40);
  textSize(min(width, height) * 0.028);
  text(
    "Now we will repeat this step for how many petals we want. For this project we will aim for 8 (" + flowerStep + "/5)",
    width * 0.1,
    30,
    width * 0.8,
    70
  );
}



function backstitchStage() {
  background(245, 235, 220);

  noStroke();
  fill(210, 30, 70);
  circle(width * 0.5, height * 0.3, 120);

  var stemX = [width * 0.5, width * 0.5, width * 0.5, width * 0.5];
  var stemY = [height * 0.42, height * 0.52, height * 0.62, height * 0.72];

  stroke(40, 140, 60);
  strokeWeight(5);
  for (var i = 0; i < savedX.length - 1; i++) {
    line(savedX[i], savedY[i], savedX[i + 1], savedY[i + 1]);
  }

  var needleH = 150;
  var needleW = needleH * (cursorImg.width / cursorImg.height);
  var eyeX = mouseX - (needleW * 0.27);
  var eyeY = mouseY - (needleH * 0.82);
  if (savedX.length > 0) {
    line(savedX[savedX.length - 1], savedY[savedY.length - 1], eyeX, eyeY);
  }

 
  if (currentStep < stemX.length) {
    noStroke();
    fill(255, 180, 0);
    circle(stemX[currentStep], stemY[currentStep], 30);
  }

  noStroke();
  fill(40);
  textSize(20);
  text("Finish off with a backstitch along the stem!", width / 2, 50);
}

function drawEndCard() {
  background(245, 235, 220);
  noStroke();
  fill(180, 40, 60);
  textSize(min(width, height) * 0.04);
  text("Congratulations! You have now made a flower :)", width * 0.1, height * 0.35, width * 0.8, height * 0.2);

  fill(40);
  textSize(20);
  text("Click anywhere to play again", width / 2, height * 0.65);
}

function mousePressed() {
  if (gameState === "OPENING") {
    gameState = "THREAD";

  } else if (gameState === "TIE") {
    // stitsch
    currentStep = 0;
    gameState = "PATA";

  } else if (gameState === "PATA") {
    // Same target dot positions as in pataStage()
    var dotX = [
      width * 0.45, width * 0.55, width * 0.44, width * 0.56,
      width * 0.44, width * 0.56, width * 0.45, width * 0.55
    ];
    var dotY = [
      height * 0.32, height * 0.32, height * 0.38, height * 0.43,
      height * 0.48, height * 0.53, height * 0.58, height * 0.65
    ];

  
    if (dist(dotX[currentStep], dotY[currentStep], mouseX, mouseY) < 35) {
      currentStep++;
      
      if (currentStep >= 8) {
        gameState = "ADD";
      }
    }

   } else if (gameState === "ADD") {
    var petalDotX = [width * 0.62, width * 0.38, width * 0.60, width * 0.39, width * 0.59];
    var petalDotY = [height * 0.52, height * 0.52, height * 0.64, height * 0.42, height * 0.41];

    if (dist(petalDotX[flowerStep], petalDotY[flowerStep], mouseX, mouseY) < 40) {
      flowerStep++;
      // Once all 8 petals are filled (showing flower6.png), move to the stem backstitch!
      if (flowerStep >= 5) {
        savedX = [width * 0.5];
        savedY = [height * 0.55];
        currentStep = 1;
        gameState = "BACKSTITCH";
      }
    }




} else if (gameState === "BACKSTITCH") {
    var stemX = [width * 0.5, width * 0.5, width * 0.5, width * 0.5];
    var stemY = [height * 0.42, height * 0.52, height * 0.62, height * 0.72];

   
    if (dist(stemX[currentStep], stemY[currentStep], mouseX, mouseY) < 35) {
      savedX.push(stemX[currentStep]);
      savedY.push(stemY[currentStep]);
      currentStep++;
      if (currentStep >= stemX.length) {
        gameState = "END";
      }
    }

  var flowerImgs = [];
var flowerStep = 0;
var savedX = [];
var savedY = [];
var gameState = "OPENING";
let cursorImg;
var petalImgs = [];
var currentStep = 0;

function preload() {
cursorImg = loadImage("Needlecopy.png");
  for (var i = 0; i < 9; i++) {
    petalImgs[i] = loadImage("step" + (i + 1) + ".png");
  }
  for (var j = 0; j < 6; j++) {
  flowerImgs[j] = loadImage("flower" + (j + 1) + ".png");
}
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
  imageMode(CENTER);
}
 
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  if (gameState === "OPENING") {
    cursor();
    drawStartCard();
  } else if (gameState === "THREAD") {
    threadStage();
  } else if (gameState === "TIE") {
    tieStage();
  } else if (gameState === "PATA") {
    pataStage();
  } else if (gameState === "ADD") {
    cursor();
    addPetalsCard();
  } else if (gameState === "BACKSTITCH") {
    backstitchStage();
  } else if (gameState === "END") {
    cursor();
    drawEndCard();
  }

    if (gameState === "TIE" || gameState === "PATA" || gameState === "BACKSTITCH") {
    noCursor();

    var needleH = 150;
    var needleW = needleH * (cursorImg.width / cursorImg.height);

    var drawX = mouseX - (needleW * 0.15);
    var drawY = mouseY - (needleH * 0.49);

    image(cursorImg, drawX, drawY, needleW, needleH);
  }
}

function drawStartCard() {
  background(245, 235, 220);
  fill(180, 40, 60);
  textSize(min(width, height) * 0.05);
  text("TENANGO EMBROIDERY", width / 2, height * 0.25);

  fill(40);
  textSize(min(width, height) * 0.028);
  text(
    "This is where you'll be learning how to do Mexican embroidery. For today's lesson, I will teach you how to do a Tenango-style embroidery flower that originated in Hidalgo, Mexico. We'll use a stitch called la pata del gallo.",
    width * 0.1,
    height * 0.35,
    width * 0.8,
    height * 0.3
  );

  fill(180, 40, 60);
  text("Click anywhere to start", width / 2, height * 0.8);
}


function threadStage() {
  background(245, 235, 220);
  cursor(); 
  var bigH = min(width, height) * 0.65;
  var bigW = bigH * (cursorImg.width / cursorImg.height);
  var centerX = width * 0.5;
  var centerY = height * 0.52;
  image(cursorImg, centerX, centerY, bigW, bigH);

  var eyeX = centerX - (bigW * 0.12);
  var eyeY = centerY - (bigH * 0.33);
  noFill();
  stroke(255, 180, 0);
  strokeWeight(4);
  circle(eyeX, eyeY, 45);

  stroke(210, 30, 70);
  strokeWeight(6);
  line(width * 0.15, height * 0.88, mouseX, mouseY);

  noStroke();
  fill(40);
  textSize(min(width, height) * 0.03);
  text("Step 1: Guide the thread through the eye of the needle!", width / 2, 50, width * 0.85);

  
  if (dist(eyeX, eyeY, mouseX, mouseY) < 30) {
    gameState = "TIE";
  }
}

function tieStage() {
  background(245, 235, 220);
  noStroke();
  fill(40);
  textSize(22);
  text("Now your needle is ready to stitch.", width / 2, 80);
}

function pataStage() {
  background(245, 235, 220);

  var imgH = min(width, height) * 0.65;
  var imgW = imgH * (petalImgs[currentStep].width / petalImgs[currentStep].height);
  image(petalImgs[currentStep], width / 2, height * 0.52, imgW, imgH);

  var dotX = [
    width * 0.45, 
    width * 0.55, 
    width * 0.44, 
    width * 0.56, 
    width * 0.44, 
    width * 0.56, 
    width * 0.45, 
    width * 0.55  
  ];
  var dotY = [
    height * 0.32,
    height * 0.32,
    height * 0.38,
    height * 0.43,
    height * 0.48,
    height * 0.53,
    height * 0.58,
    height * 0.65
  ];

 
  var needleH = 150;
  var needleW = needleH * (cursorImg.width / cursorImg.height);
  var eyeX = mouseX - (needleW * 0.27);
  var eyeY = mouseY - (needleH * 0.82);

  stroke(210, 30, 70);
  strokeWeight(4);
  line(dotX[currentStep], dotY[currentStep], eyeX, eyeY);

  
  noStroke();
  fill(255, 180, 0, 200);
  circle(dotX[currentStep], dotY[currentStep], 30);

  
  fill(40);
  textSize(20);
  text("La Pata del Gallo: Click the yellow dot to make the next stitch (" + (currentStep + 1) + "/8)", width / 2, 50);
}

function addPetalsCard() {
  background(245, 235, 220);

  // Draw the current multi-petal flower frame
  var fH = min(width, height) * 0.65;
  var fW = fH * (flowerImgs[flowerStep].width / flowerImgs[flowerStep].height);
  image(flowerImgs[flowerStep], width / 2, height * 0.54, fW, fH);

  // Target dots placed over the 5 remaining blank petals in order
  var petalDotX = [
    width * 0.62, 
    width * 0.38, 
    width * 0.60, 
    width * 0.39, 
    width * 0.59 
  ];
  var petalDotY = [
    height * 0.52,
    height * 0.52,
    height * 0.64,
    height * 0.42,
    height * 0.41
  ];

  
  if (flowerStep < petalDotX.length) {
    noStroke();
    fill(255, 180, 0, 210);
    circle(petalDotX[flowerStep], petalDotY[flowerStep], 35);
  }

  noStroke();
  fill(40);
  textSize(min(width, height) * 0.028);
  text(
    "Now we will repeat this step for how many petals we want. For this project we will aim for 8 (" + flowerStep + "/5)",
    width * 0.1,
    30,
    width * 0.8,
    70
  );
}



function backstitchStage() {
  background(245, 235, 220);

  noStroke();
  fill(210, 30, 70);
  circle(width * 0.5, height * 0.3, 120);

  var stemX = [width * 0.5, width * 0.5, width * 0.5, width * 0.5];
  var stemY = [height * 0.42, height * 0.52, height * 0.62, height * 0.72];

  stroke(40, 140, 60);
  strokeWeight(5);
  for (var i = 0; i < savedX.length - 1; i++) {
    line(savedX[i], savedY[i], savedX[i + 1], savedY[i + 1]);
  }

  var needleH = 150;
  var needleW = needleH * (cursorImg.width / cursorImg.height);
  var eyeX = mouseX - (needleW * 0.27);
  var eyeY = mouseY - (needleH * 0.82);
  if (savedX.length > 0) {
    line(savedX[savedX.length - 1], savedY[savedY.length - 1], eyeX, eyeY);
  }

 
  if (currentStep < stemX.length) {
    noStroke();
    fill(255, 180, 0);
    circle(stemX[currentStep], stemY[currentStep], 30);
  }

  noStroke();
  fill(40);
  textSize(20);
  text("Finish off with a backstitch along the stem!", width / 2, 50);
}

function drawEndCard() {
  background(245, 235, 220);
  noStroke();
  fill(180, 40, 60);
  textSize(min(width, height) * 0.04);
  text("Congratulations! You have now made a flower :)", width * 0.1, height * 0.35, width * 0.8, height * 0.2);

  fill(40);
  textSize(20);
  text("Click anywhere to play again", width / 2, height * 0.65);
}

function mousePressed() {
  if (gameState === "OPENING") {
    gameState = "THREAD";

  } else if (gameState === "TIE") {
    // stitsch
    currentStep = 0;
    gameState = "PATA";

  } else if (gameState === "PATA") {
    // Same target dot positions as in pataStage()
    var dotX = [
      width * 0.45, width * 0.55, width * 0.44, width * 0.56,
      width * 0.44, width * 0.56, width * 0.45, width * 0.55
    ];
    var dotY = [
      height * 0.32, height * 0.32, height * 0.38, height * 0.43,
      height * 0.48, height * 0.53, height * 0.58, height * 0.65
    ];

  
     if (dist(dotX[currentStep], dotY[currentStep], mouseX, mouseY) < 35) {
      currentStep++;
      if (currentStep >= 8) {
        flowerStep = 0;
        gameState = "ADD";
      }
    }

   } else if (gameState === "ADD") {
    var petalDotX = [width * 0.62, width * 0.38, width * 0.60, width * 0.39, width * 0.59];
    var petalDotY = [height * 0.52, height * 0.52, height * 0.64, height * 0.42, height * 0.41];

    if (dist(petalDotX[flowerStep], petalDotY[flowerStep], mouseX, mouseY) < 40) {
      flowerStep++;
     
      if (flowerStep >= 5) {
        savedX = [width * 0.5];
        savedY = [height * 0.55];
        currentStep = 1;
        gameState = "BACKSTITCH";
      }
    }


} else if (gameState === "BACKSTITCH") {
    var stemX = [width * 0.5, width * 0.5, width * 0.5, width * 0.5];
    var stemY = [height * 0.42, height * 0.52, height * 0.62, height * 0.72];

   
    if (dist(stemX[currentStep], stemY[currentStep], mouseX, mouseY) < 35) {
      savedX.push(stemX[currentStep]);
      savedY.push(stemY[currentStep]);
      currentStep++;
      if (currentStep >= stemX.length) {
        gameState = "END";
      }
    }

   } else if (gameState === "END") {
   
    currentStep = 0;
     flowerStep = 0;
    savedX = [];
    savedY = [];
    gameState = "OPENING";
  }

  return false;
}
