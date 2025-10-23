// HORROR CHARACTER IMAGE FILE
let characters = [
  { name: "Art", file: "Art.JPG" },
  { name: "Freddy", file: "Freddy.JPG" },
  { name: "Ghostface", file: "Ghostface.JPG" },
  { name: "Jason", file: "Jason.JPG" }
];
//KEEPS TRACK OF WHAT CHARACTERS WHERE PICK
let characterImages = []; 
let chosenCharacter = null;

//GOES THROUGH ALL THE CHARACTER IN THE LIST AND MAKES SURE ALL IMAGES ARE READY
function preload() {
  // load all images
  for (let c of characters) {
    characterImages.push(loadImage(c.file));
  }
}
//TO MAKES SURE THE CANVAS IS THE SIZE OF THE WINDOW
function setup() {
  createCanvas(windowWidth, windowHeight);
  imageMode(CENTER);
  textAlign(CENTER, CENTER);
  textFont('cc-monstrosity-brain'); // Font
}

// BACKGROUND
function draw() {
  background(20);

// IF ___ THEN___
  if (chosenCharacter != null) { // THEN show the character and name
    let img = characterImages[chosenCharacter];
    let name = characters[chosenCharacter].name;

    // IMAGE SIZE AND MAKES SURE THE IMAGE IS AT A GOOD SIZE
    let maxImgSize = 300; 
    let imgWidth = img.width;
    let imgHeight = img.height;
    let scaleFactor = min(maxImgSize / imgWidth, maxImgSize / imgHeight);

    let displayWidth = imgWidth * scaleFactor;
    let displayHeight = imgHeight * scaleFactor;

    // BORDER AROUND IMAGE
    stroke(255);
    strokeWeight(4);
    noFill();
    rectMode(CENTER);
    rect(width / 2, height / 2, displayWidth, displayHeight);

    // DRAW IMAGE PROPORTIONALLY
    image(img, width / 2, height / 2, displayWidth, displayHeight);

    // NAME UNDERNEATH
    noStroke();
    textSize(48);
    fill(255);
    text(name, width / 2, height / 2 + displayHeight / 2 + 50);

    // INSTRUCTIONS
    textSize(24);
    text("Click anywhere to play again", width / 2, height / 2 + displayHeight / 2 + 100);
  } else {
    // OTHERWISE, show the start text
    fill(255);
    textSize(48);
    text("Press SPACE to see your horror character!", width / 2, height / 2);
  }
}

// SPACE FOR RANDOM CHARACTER
function keyPressed() {
  if (key === " ") { // IF spacebar pressed THEN pick random character
    chosenCharacter = floor(random(characterImages.length));
  }
}

// CLICK TO RESET
function mousePressed() {
  if (chosenCharacter != null) { // IF a character is chosen THEN reset
    chosenCharacter = null;
  }
}

// RESIZE CANVAS WHEN WINDOW SIZE CHANGES
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}