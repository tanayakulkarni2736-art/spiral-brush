function setup() {
  createCanvas(700, 500);

  // R, G & B values.
  background(250, 255, 230);

  // take a big brush
  strokeWeight(2);
  // dip it in color blue
  stroke("blue");
  // frameRate(100);
}

function draw() {
  //declare variables
  let posY = mouseY;
  let posX = mouseX;
  // place a circle on a screen
  circle(mouseX,mouseY,100);
}
 //call jump function
  jump();


function jump() {
  console.log('Jumpy!!!!');

}