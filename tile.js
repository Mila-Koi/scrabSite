class tile{
  constructor(x, y, c){
    this.x = x;
    this.y = y;
    this.boardX = -1;
    this.boardY = -1;
    this.char = c;
    this.pointVal = charVals.get(this.char);
    this.tileColor = color(242, 235, 177);
    this.committedColor = color(227, 217, 168);
    this.charColor = color(0, 0, 0);
    this.isBlank = false;
    this.onBoard = false;
    this.committedToBoard = false;
    this.swapping = false;
  }

  draw(){
    if(this.swapping){
      push();
      strokeWeight(1.3);
      stroke(255, 0, 0);
    }
    if(this.committedToBoard){
      push();
      strokeWeight(1.3);
      stroke(0, 0, 0);
    }
    if(this.committedToBoard){
      fill(this.committedColor);
    }
    else{
      fill(this.tileColor);
    }
    square(this.x, this.y, tileSize);
    if(this.swapping){
      pop();
    }
    if(this.committedToBoard){
      pop();
    }
    fill(this.charColor);
    textAlign(CENTER, CENTER);
    if(this.char !== " " && this.char !== ""){
      textSize(tileSize * 0.85);
      text(this.char, this.x + (tileSize / 2), this.y + (tileSize / 2));
    }
    if(this.pointVal !== 0){
      textSize(tileSize * 0.3);
      text(this.pointVal, this.x + tileSize * 0.85, this.y + tileSize * 0.85);
    }
  }
}