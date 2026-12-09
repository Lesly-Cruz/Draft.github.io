var flowerImgs = [];
var flowerStep = 0;
var vineImgs = [];
var vineStep = 0;
var savedX = [];
var savedY = [];
var gameState = "OPENING";
let cursorImg;
var petalImgs = [];
var currentStep = 0;

function preload() {
cursorImg = loadImage("Needlecopy.png");
 for (var i = 0; i < 10; i++) {
  petalImgs[i] = loadImage("step" + (i + 1) + ".png");
}
for (var j = 0; j < 9; j++) {
  flowerImgs[j] = loadImage("flower" + (j + 1) + ".png");
}
 for (var k = 0; k < 6; k++) {
  vineImgs[k] = loadImage("Back" + (k + 1) + ".png");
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

  if (gameState === "TIE" || gameState === "PATA" || gameState === "ADD" || gameState === "BACKSTITCH") {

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
    width * 0.48, 
    width * 0.51, 
    width * 0.47, 
    width * 0.52,
    width * 0.47, 
    width * 0.53, 
    width * 0.46,
    width * 0.53, 
    width * 0.48  
  ];
  var dotY = [
    height * 0.53,
    height * 0.54,
    height * 0.56,
    height * 0.57,
    height * 0.59,
    height * 0.55,
    height * 0.62,
    height * 0.68,
    height * 0.72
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
  background(235, 230, 220);

 
  var fH = min(width, height) * 0.75;
  var fW = fH * (flowerImgs[flowerStep].width / flowerImgs[flowerStep].height);
  image(flowerImgs[flowerStep], width / 2, height * 0.53, fW, fH);

 
  var petalDotX = [
    width * 0.58, 
    width * 0.42, 
    width * 0.37, 
    width * 0.42, 
    width * 0.50, 
    width * 0.59, 
    width * 0.61, 
    width * 0.50  
  ];
  var petalDotY = [
    height * 0.63,
    height * 0.63,
    height * 0.51,
    height * 0.38,
    height * 0.33,
    height * 0.39,
    height * 0.52,
    height * 0.51
  ];

  if (flowerStep < petalDotX.length) {
    noStroke();
    fill(255, 180, 0, 220);
    circle(petalDotX[flowerStep], petalDotY[flowerStep], 35);
  }

  noStroke();
  fill(40);
  textSize(min(width, height) * 0.028);
  text(
    "Repeat la pata del gallo for all 8 petals & center! (" + flowerStep + "/8)",
    width * 0.1,
    30,
    width * 0.8,
    60
  );

}



function backstitchStage() {
  background(235, 230, 220);


  var vH = min(width, height) * 0.75;
  var vW = vH * (vineImgs[vineStep].width / vineImgs[vineStep].height);
  image(vineImgs[vineStep], width / 2, height * 0.53, vW, vH);

  
  var vineDotX = [
    width * 0.48,
    width * 0.42, 
    width * 0.34,
    width * 0.38, 
    width * 0.40  
  ];
  var vineDotY = [
    height * 0.64,
    height * 0.73,
    height * 0.65,
    height * 0.54,
    height * 0.60
  ];

 
  var needleH = 150;
  var needleW = needleH * (cursorImg.width / cursorImg.height);
  var eyeX = mouseX - (needleW * 0.27);
  var eyeY = mouseY - (needleH * 0.82);

  if (vineStep < vineDotX.length) {
    stroke(30, 120, 50);
    strokeWeight(4);
    line(vineDotX[vineStep], vineDotY[vineStep], eyeX, eyeY);

    noStroke();
    fill(255, 180, 0, 220);
    circle(vineDotX[vineStep], vineDotY[vineStep], 35);
  }

  noStroke();
  fill(40);
  textSize(min(width, height) * 0.028);
  text("Finish off with a backstitch along the stem! (" + vineStep + "/5)", width / 2, 45);
}


function drawEndCard() {
  background(235, 230, 220);


  var endH = min(width, height) * 0.48;
  var endW = endH * (vineImgs[5].width / vineImgs[5].height);
  image(vineImgs[5], width / 2, height * 0.36, endW, endH);

  noStroke();
  fill(180, 40, 60);
  textSize(min(width, height) * 0.038);
  text("Congratulations! You have now made a flower :)", width * 0.1, height * 0.66, width * 0.8, height * 0.12);

  fill(40);
  textSize(20);
  text("Click anywhere to play again", width / 2, height * 0.82);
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
    width * 0.48, 
    width * 0.51, 
    width * 0.47, 
    width * 0.52, 
    width * 0.47, 
    width * 0.53, 
    width * 0.46,
    width * 0.53,
    width * 0.48  
  ];
  var dotY = [
    height * 0.53,
    height * 0.54,
    height * 0.56,
    height * 0.57,
    height * 0.59,
    height * 0.55,
    height * 0.62,
    height * 0.68,
    height * 0.72
  ];


  
    if (dist(dotX[currentStep], dotY[currentStep], mouseX, mouseY) < 35) {
      currentStep++;
      
      if (currentStep >= 8) {
        gameState = "ADD";
      }
    }

   } else if (gameState === "ADD") {
    var petalDotX = [
      width * 0.58, width * 0.42, width * 0.37, width * 0.42,
      width * 0.50, width * 0.59, width * 0.61, width * 0.50
    ];
    var petalDotY = [
      height * 0.63, height * 0.63, height * 0.51, height * 0.38,
      height * 0.33, height * 0.39, height * 0.52, height * 0.51
    ];

    if (dist(petalDotX[flowerStep], petalDotY[flowerStep], mouseX, mouseY) < 40) {
      flowerStep++;
      if (flowerStep >= 8) {
        savedX = [width * 0.5];
        savedY = [height * 0.55];
        currentStep = 1;
        gameState = "BACKSTITCH";
      }
    }


  } else if (gameState === "BACKSTITCH") {
    var vineDotX = [width * 0.48, width * 0.42, width * 0.34, width * 0.38, width * 0.40];
    var vineDotY = [height * 0.64, height * 0.73, height * 0.65, height * 0.54, height * 0.60];

    if (dist(vineDotX[vineStep], vineDotY[vineStep], mouseX, mouseY) < 40) {
      vineStep++;
      if (vineStep >= 5) {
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

