let cWidth = 500;
let boardSize = 15;
let tileSize = Math.floor(cWidth / (boardSize + 1));
let horizMargin = (cWidth - (tileSize * boardSize)) / 2;
let topMargin = horizMargin;
let hideBtnVertMargin = topMargin / 2;
let hideBtnHeight = tileSize * 0.8;
let hideBtnWidth = hideBtnHeight * 2;
let hideBtnColor;
let hideBtnText = "HIDE";
let hideBtnX = horizMargin;
let hideBtnY = topMargin + (boardSize * tileSize) + hideBtnVertMargin;
let btnHorizMargin = horizMargin / 2.2;
let subBtnVertMargin = hideBtnVertMargin;
let subBtnHeight = hideBtnHeight;
let subBtnWidth = subBtnHeight * 2.7;
let subBtnColor;
let subBtnText = "SUBMIT";
let subBtnX = hideBtnX + hideBtnWidth + btnHorizMargin;
let subBtnY = hideBtnY;
let retBtnVertMargin = hideBtnVertMargin;
let retBtnHeight = hideBtnHeight;
let retBtnWidth = retBtnHeight * 2.8;
let retBtnColor;
let retBtnText = "RETURN";
let retBtnX = subBtnX + subBtnWidth + btnHorizMargin;
let retBtnY = hideBtnY;
let swapBtnVertMargin = hideBtnVertMargin;
let swapBtnHeight = hideBtnHeight;
let swapBtnWidth = swapBtnHeight * 2;
let swapBtnColor;
let swapBtnText = "SWAP";
let swapBtnX = retBtnX + retBtnWidth + btnHorizMargin;
let swapBtnY = hideBtnY;
let passBtnVertMargin = hideBtnVertMargin;
let passBtnHeight = hideBtnHeight;
let passBtnWidth = passBtnHeight * 2;
let passBtnColor;
let passBtnText = "PASS";
let passBtnX = swapBtnX + swapBtnWidth + btnHorizMargin;
let passBtnY = hideBtnY;
let passCount = 0;
let maxPasses = 4;
let swapping = false;
let numSwapSelected = 0;
let swappingIndices = [];
let swappingTextColor;
let botMargin = tileSize * 4;
let cHeight = topMargin + (boardSize * tileSize) + botMargin;
let tileArr = [];
let bonusDrawArr = [];
let bonusUsedArr = [];
let firstTurn = true;
let tileBag = [" ", " ", "E", "E", "E", "E", "E", "E", "E", "E", "E",
               "E", "E", "E", "A", "A", "A", "A", "A", "A", "A", "A",
               "A", "I", "I", "I", "I", "I", "I", "I", "I", "I", "O",
               "O", "O", "O", "O", "O", "O", "O", "N", "N", "N", "N",
               "N", "N", "R", "R", "R", "R", "R", "R", "T", "T", "T",
               "T", "T", "T", "L", "L", "L", "L", "S", "S", "S", "S",
               "U", "U", "U", "U", "D", "D", "D", "D", "G", "G", "G",
               "B", "B", "C", "C", "M", "M", "P", "P", "F", "F", "H",
               "H", "V", "V", "W", "W", "Y", "Y", "K", "J", "X", "Q", "Z"];
let p1Tiles = [];
let p2Tiles = [];
let p1RackIndices = [];
let p2RackIndices = [];
let blankChar = -1;
let playerTurn = 1;
let playerTurnText = "Turn: Player " + playerTurn;
let p1Score = 0;
let p2Score = 0;
let draggingTileIndex = -1;
let dragOffX = 0;
let dragOffY = 0;
let rackPos = [];
for(let i = 0; i < 7; i++){
  rackPos.push({
    x: ((horizMargin * i) / 2) + (tileSize * i) + horizMargin,
    y: cHeight - botMargin + (hideBtnVertMargin * 2) + hideBtnHeight
  });
}
let hideBtnPressed = false;
let subBtnPressed = false;
let retBtnPressed = false;
let swapBtnPressed = false;
let passBtnPressed = false;
let tilesHidden = false;
let bgColor;
let tripWordColor;
let doubWordColor;
let tripLetterColor;
let doubLetterColor;
let boardColor;
let starColor;
let starSymbolColor;
let dictionary;

let charVals = new Map();
charVals.set("", 0);
charVals.set(" ", 0);
charVals.set("A", 1);
charVals.set("B", 3);
charVals.set("C", 3);
charVals.set("D", 2);
charVals.set("E", 1);
charVals.set("F", 4);
charVals.set("G", 2);
charVals.set("H", 4);
charVals.set("I", 1);
charVals.set("J", 8);
charVals.set("K", 5);
charVals.set("L", 1);
charVals.set("M", 3);
charVals.set("N", 1);
charVals.set("O", 1);
charVals.set("P", 3);
charVals.set("Q", 10);
charVals.set("R", 1);
charVals.set("S", 1);
charVals.set("T", 1);
charVals.set("U", 1);
charVals.set("V", 4);
charVals.set("W", 4);
charVals.set("X", 8);
charVals.set("Y", 4);
charVals.set("Z", 10);


function mousePressed(){
  if(!tilesHidden && draggingTileIndex === -1){
    if(playerTurn === 1){
      for(let i = 0; i < p1Tiles.length; i++){
        if(mouseX >= p1Tiles[i].x && mouseX <= p1Tiles[i].x + tileSize && mouseY >= p1Tiles[i].y && mouseY <= p1Tiles[i].y + tileSize){
          if(!swapping){
            draggingTileIndex = i;
            p1RackIndices[i] = false;
            dragOffX = mouseX - p1Tiles[i].x;
            dragOffY = mouseY - p1Tiles[i].y;
            return;
          }
          else{
            if(p1Tiles[i].swapping){
              p1Tiles[i].swapping = false;
              numSwapSelected--;
              swappingIndices.splice(swappingIndices.indexOf(i), 1);
            }
            else if(tileBag.length - numSwapSelected > 0){
              p1Tiles[i].swapping = true;
              numSwapSelected++;
              swappingIndices.push(i);
            }
          }
        }
      } 
    }
    else{
      for(let i = 0; i < p2Tiles.length; i++){
        if(mouseX >= p2Tiles[i].x && mouseX <= p2Tiles[i].x + tileSize && mouseY >= p2Tiles[i].y && mouseY <= p2Tiles[i].y + tileSize){
          if(!swapping){
            draggingTileIndex = i;
            p2RackIndices[i] = false;
            dragOffX = mouseX - p2Tiles[i].x;
            dragOffY = mouseY - p2Tiles[i].y;
            return;
          }
          else{
            if(p2Tiles[i].swapping){
              p2Tiles[i].swapping = false;
              numSwapSelected--;
              swappingIndices.splice(swappingIndices.indexOf(i), 1);
            }
            else if(tileBag.length - numSwapSelected > 0){
              p2Tiles[i].swapping = true;
              numSwapSelected++;
              swappingIndices.push(i);
            }
          }
        }
      } 
    }
  }
  // Would have exited function if clicked a tile, safe to resume here
  // Don't want to enable clicking hide if a tile is grabbed
  if(draggingTileIndex === -1){
    if(mouseX > hideBtnX && mouseX < hideBtnX + hideBtnWidth && mouseY > hideBtnY && mouseY < hideBtnY + hideBtnHeight){
      hideBtnPressed = true;
    }
    else if(mouseX > subBtnX && mouseX < subBtnX + subBtnWidth && mouseY > subBtnY && mouseY < subBtnY + subBtnHeight){
      subBtnPressed = true;
    }
    else if(mouseX > retBtnX && mouseX < retBtnX + retBtnWidth && mouseY > retBtnY && mouseY < retBtnY + retBtnHeight){
      retBtnPressed = true;
    }
    else if(mouseX > swapBtnX && mouseX < swapBtnX + swapBtnWidth && mouseY > swapBtnY && mouseY < swapBtnY + swapBtnHeight){
      swapBtnPressed = true;
    }
    else if(mouseX > passBtnX && mouseX < passBtnX + passBtnWidth && mouseY > passBtnY && mouseY < passBtnY + passBtnHeight){
      passBtnPressed = true;
    }
  }
}

function mouseReleased(){
  if(!tilesHidden && draggingTileIndex !== -1){
    if(playerTurn === 1){
      let tileX = p1Tiles[draggingTileIndex].x;
      let tileY = p1Tiles[draggingTileIndex].y;

      if(tileX < horizMargin - (tileSize / 2) || tileX > cWidth - horizMargin - (tileSize / 2) ||
         tileY < topMargin - (tileSize / 2) || tileY > topMargin + (tileSize * boardSize) - (tileSize / 2)){
        returnOne();
      }
      else{
        if(p1Tiles[draggingTileIndex].char === " "){
          while(blankChar < 65 || (blankChar > 90 && blankChar < 97) || blankChar > 122){
            blankChar = prompt("Enter letter for blank");
            blankChar = blankChar.charCodeAt(0);
          }
          p1Tiles[draggingTileIndex].char = String.fromCharCode(blankChar).toUpperCase();
          blankChar = -1;
        }
        
        let newX = Math.round((tileX - horizMargin) / tileSize);
        let newY = Math.round((tileY - topMargin) / tileSize);
        let emptySpace = true;
        for(let i = 0; i < tileArr.length; i++){
          if(tileArr[i].boardX === newX && tileArr[i].boardY === newY){
            emptySpace = false;
            break;
          }
        }
        for(let i = 0; i < p1Tiles.length; i++){
          if(i === draggingTileIndex){
            continue;
          }
          if(p1Tiles[i].boardX === newX && p1Tiles[i].boardY === newY){
            emptySpace = false;
            break;
          }
        }
        if(emptySpace){
          p1Tiles[draggingTileIndex].x = newX * tileSize + horizMargin;
          p1Tiles[draggingTileIndex].y = newY * tileSize + topMargin;
          p1Tiles[draggingTileIndex].boardX = newX;
          p1Tiles[draggingTileIndex].boardY = newY;
          p1Tiles[draggingTileIndex].onBoard = true;
          p1RackIndices[draggingTileIndex] = false;
          draggingTileIndex = -1;
        }
        else{
          returnOne();
        }
      }
    }
    else{
      let tileX = p2Tiles[draggingTileIndex].x;
      let tileY = p2Tiles[draggingTileIndex].y;

      if(tileX < horizMargin - (tileSize / 2) || tileX > cWidth - horizMargin - (tileSize / 2) ||
         tileY < topMargin - (tileSize / 2) || tileY > topMargin + (tileSize * boardSize) - (tileSize / 2)){
        returnOne();
      }
      else{
        if(p2Tiles[draggingTileIndex].char === " "){
          while(blankChar < 65 || (blankChar > 90 && blankChar < 97) || blankChar > 122){
            blankChar = prompt("Enter letter for blank");
            blankChar = blankChar.charCodeAt(0);
          }
          p2Tiles[draggingTileIndex].char = String.fromCharCode(blankChar).toUpperCase();
          blankChar = -1;
        }
        
        let newX = Math.round((tileX - horizMargin) / tileSize);
        let newY = Math.round((tileY - topMargin) / tileSize);
        let emptySpace = true;
        for(let i = 0; i < tileArr.length; i++){
          if(tileArr[i].boardX === newX && tileArr[i].boardY === newY){
            emptySpace = false;
            break;
          }
        }
        for(let i = 0; i < p2Tiles.length; i++){
          if(i === draggingTileIndex){
            continue;
          }
          if(p2Tiles[i].boardX === newX && p2Tiles[i].boardY === newY){
            emptySpace = false;
            break;
          }
        }
        if(emptySpace){
          p2Tiles[draggingTileIndex].x = newX * tileSize + horizMargin;
          p2Tiles[draggingTileIndex].y = newY * tileSize + topMargin;
          p2Tiles[draggingTileIndex].boardX = newX;
          p2Tiles[draggingTileIndex].boardY = newY;
          p2Tiles[draggingTileIndex].onBoard = true;
          p2RackIndices[draggingTileIndex] = false;
          draggingTileIndex = -1;
        }
        else{
          returnOne();
        }
      }
    }
  }
  else if(hideBtnPressed){
    if(mouseX > hideBtnX && mouseX < hideBtnX + hideBtnWidth && mouseY > hideBtnY && mouseY < hideBtnY + hideBtnHeight){
      tilesHidden = !tilesHidden;
    }
  }
  else if(subBtnPressed){
    if(mouseX > subBtnX && mouseX < subBtnX + subBtnWidth && mouseY > subBtnY && mouseY < subBtnY + subBtnHeight){
      submitWord();
    }
  }
  else if(retBtnPressed){
    if(mouseX > retBtnX && mouseX < retBtnX + retBtnWidth && mouseY > retBtnY && mouseY < retBtnY + retBtnHeight){
      returnToRack();
    }
  }
  else if(swapBtnPressed){
    if(mouseX > swapBtnX && mouseX < swapBtnX + swapBtnWidth && mouseY > swapBtnY && mouseY < swapBtnY + swapBtnHeight){
      if(!swapping){
        let tilesOnBoard = false;
        if(playerTurn === 1){
          for(let i = 0; i < p1Tiles.length; i++){
            if(p1Tiles[i].onBoard){
              tilesOnBoard = true;
              break;
            }
          }
        }
        else{
          for(let i = 0; i < p2Tiles.length; i++){
            if(p2Tiles[i].onBoard){
              tilesOnBoard = true;
              break;
            }
          }
        }
        if(tilesOnBoard){
          alert("Cannot swap with tiles on the board");
        }
        else{
          swapping = true;
        }
      }
      else{
        if(numSwapSelected >= 1){
          let newChars = [];
          for(let i = 0; i < swappingIndices.length; i++){
            let randTileIndex = Math.floor(Math.random() * tileBag.length);
            newChars.push(tileBag[randTileIndex]);
            tileBag.splice(randTileIndex, 1);
          }
          if(playerTurn === 1){
            for(let i = 0; i < swappingIndices.length; i++){
              tileBag.push(p1Tiles[swappingIndices[i]].char);
              p1Tiles[swappingIndices[i]].char = newChars[i];
              if(newChars[i] === " "){
                p1Tiles[swappingIndices[i]].isBlank = true;
              }
            }
          }
          else{
            for(let i = 0; i < swappingIndices.length; i++){
              tileBag.push(p2Tiles[swappingIndices[i]].char);
              p2Tiles[swappingIndices[i]].char = newChars[i];
              if(newChars[i] === " "){
                p2Tiles[swappingIndices[i]].isBlank = true;
              }
            }
          }
          playerTurn = 3 - playerTurn;
          playerTurnText = "Turn: Player " + playerTurn;
          tilesHidden = true;
        }
        for(let i = 0; i < p1Tiles.length; i++){
          p1Tiles[i].swapping = false;
        }
        for(let i = 0; i < p2Tiles.length; i++){
          p2Tiles[i].swapping = false;
        }
        returnToRack();
        passCount = 0;
        swapping = false;
        numSwapSelected = 0;
        swappingIndices = [];
      }
    }  
  }
  else if(passBtnPressed){
    if(mouseX > passBtnX && mouseX < passBtnX + passBtnWidth && mouseY > passBtnY && mouseY < passBtnY + passBtnHeight){
      passCount++;
      if(passCount >= maxPasses){
        gameOver();
      }
      else{
        playerTurn = 3 - playerTurn;
        playerTurnText = "Turn: Player " + playerTurn;
        tilesHidden = true;
      }
    }
  }

  hideBtnPressed = false;
  subBtnPressed = false;
  retBtnPressed = false;
  swapBtnPressed = false;
  passBtnPressed = false;
}

function keyPressed(){
  if(keyCode === 32){
    if(swapping){
      for(let i = 0; i < p1Tiles.length; i++){
        p1Tiles[i].swapping = false;
      }
      for(let i = 0; i < p2Tiles.length; i++){
        p2Tiles[i].swapping = false;
      }
      returnToRack();
      swapping = false;
      numSwapSelected = 0;
      swappingIndices = [];
    }
  }
}

function submitWord(){
// arr is a pointer to p1Tiles or p2Tiles, consider using this method
// to clean up code in other places
  let pTiles;
  if(playerTurn === 1){
    pTiles = p1Tiles;
  }
  else{
    pTiles = p2Tiles;
  }
  let onBoardArr = [];
  for(let i = 0; i < pTiles.length; i++){
    if(pTiles[i].onBoard && !pTiles[i].committedToBoard){
      onBoardArr.push(pTiles[i]);
    }
  }
  if(onBoardArr.length === 0){
    alert("Nothing to submit");
    return;
  }
  // Check if first turn and goes through middle
  if(firstTurn){
    let goesThroughMiddle = false;
    for(let i = 0; i < onBoardArr.length; i++){
      if(onBoardArr[i].boardX === 7 && onBoardArr[i].boardY === 7){
        goesThroughMiddle = true;
        break;
      }
    }
    if(!goesThroughMiddle){
      alert("Word must go through the middle of the board on the first turn");
      return;
    }
  }
  else{
    let connectedToOthers = false;
    for(let i = 0; i < onBoardArr.length; i++){
      for(let j = 0; j < tileArr.length; j++){
        if(onBoardArr[i].boardX === tileArr[j].boardX && onBoardArr[i].boardY === tileArr[j].boardY + 1){
          connectedToOthers = true;
          break;
        }
        if(onBoardArr[i].boardX === tileArr[j].boardX && onBoardArr[i].boardY === tileArr[j].boardY - 1){
          connectedToOthers = true;
          break;
        }
        if(onBoardArr[i].boardX === tileArr[j].boardX + 1 && onBoardArr[i].boardY === tileArr[j].boardY){
          connectedToOthers = true;
          break;
        }
        if(onBoardArr[i].boardX === tileArr[j].boardX - 1 && onBoardArr[i].boardY === tileArr[j].boardY){
          connectedToOthers = true;
          break;
        }
      }
      if(connectedToOthers){
        break;
      }
    }
    if(!connectedToOthers){
      alert("Tiles not connected to existing words");
      return;
    }
  }
  
  let sameRow = true;
  let sameCol = true;
  let xPos = onBoardArr[0].boardX;
  let yPos = onBoardArr[0].boardY;
  for(let i = 1; i < onBoardArr.length; i++){
    if(onBoardArr[i].boardX !== xPos){
      sameCol = false;
    }
    if(onBoardArr[i].boardY !== yPos){
      sameRow = false;
    }
  }

  if(!sameRow && !sameCol){
    alert("Placed tiles must be horizontally or vertically aligned");
    return;
  }
  let wordArr = [];
  let pointArr = [];

  if(sameRow){
    let wordObj = checkHorizWord(onBoardArr, onBoardArr[0]);
    if(wordObj.word.length > 1){
      wordArr.push(wordObj.word);
      pointArr.push(wordObj.points);
    }

    for(let i = 0; i < onBoardArr.length; i++){
      wordObj = checkVertWord(onBoardArr, onBoardArr[i]);
      if(wordObj.word.length > 1){
        wordArr.push(wordObj.word);
        pointArr.push(wordObj.points);
      }
    }
  }
  else{
    let wordObj = checkVertWord(onBoardArr, onBoardArr[0]);
    if(wordObj.word.length > 1){
      wordArr.push(wordObj.word);
      pointArr.push(wordObj.points);
    }

    for(let i = 0; i < onBoardArr.length; i++){
      wordObj = checkHorizWord(onBoardArr, onBoardArr[i]);
      if(wordObj.word.length > 1){
        wordArr.push(wordObj.word);
        pointArr.push(wordObj.points);
      }
    }
  }

  if(wordArr.length < 1){
    alert("Placed tiles do not form a valid word");
    return;
  }
  let wordSuccess = true;
  for(let i = 0; i < wordArr.length; i++){
    if(!dictionary.includes(wordArr[i])){
      alert(wordArr[i] + " is not a valid word");
      wordSuccess = false;
      return;
    }
  }
  for(let i = 0; i < onBoardArr.length; i++){
    onBoardArr[i].committedToBoard = true;
    tileArr.push(onBoardArr[i]);
    bonusUsedArr[onBoardArr[i].boardY][onBoardArr[i].boardX] = "";
    for(let j = 0; j < pTiles.length; j++){
      if(onBoardArr[i].boardX === pTiles[j].boardX && onBoardArr[i].boardY === pTiles[j].boardY){
        pTiles.splice(j, 1);
        break;
      }
    }
  }
  for(let i = pTiles.length; i < 7; i++){
    if(tileBag.length > 0){
      let randTileIndex = Math.floor(Math.random() * tileBag.length);
      pTiles.push(new tile(-1, -1, tileBag[randTileIndex]));
      if(pTiles[pTiles.length - 1].char === " "){
        pTiles[pTiles.length - 1].isBlank = true;
      }
      tileBag.splice(randTileIndex, 1);
    }
  }
  returnToRack();
  for(let i = 0; i < pointArr.length; i++){
    if(playerTurn === 1){
      p1Score += pointArr[i];
    }
    else{
      p2Score += pointArr[i];
    }
  }
  if(onBoardArr.length === 7){
    if(playerTurn === 1){
      p1Score += 50;
    }
    else{
      p2Score += 50;
    }
  }
  if(pTiles.length === 0){
    gameOver();
    return;
  }
  playerTurn = 3 - playerTurn;
  playerTurnText = "Turn: Player " + playerTurn;
  tilesHidden = true;
  firstTurn = false;
  passCount = 0;
}

function checkHorizWord(boardTiles, checkTile){
  let xPos = checkTile.boardX;
  let yPos = checkTile.boardY;
  let possWord = checkTile.char;
  let possPoints = 0;
  let possMult = 1;
  let newCalc = calcPoints(yPos, xPos, checkTile.pointVal);
  possPoints += newCalc.points;
  possMult *= newCalc.mult;
  
  for(let i = 1; i <= xPos; i++){
    let foundTile = false;
    for(let j = 0; j < tileArr.length; j++){
      if(tileArr[j].boardY === yPos && tileArr[j].boardX === xPos - i){
        possWord = tileArr[j].char + possWord;
        newCalc = calcPoints(yPos, xPos - i, tileArr[j].pointVal);
        possPoints += newCalc.points;
        possMult *= newCalc.mult;
        foundTile = true;
        break;
      }
    }
    if(!foundTile){
      for(let j = 0; j < boardTiles.length; j++){
        if(boardTiles[j].boardY === yPos && boardTiles[j].boardX === xPos - i){
          possWord = boardTiles[j].char + possWord;
          newCalc = calcPoints(yPos, xPos - i, boardTiles[j].pointVal);
          possPoints += newCalc.points;
          possMult *= newCalc.mult;
          foundTile = true;
          break;
        }
      }
    }
    if(!foundTile){
      break;
    }
  }
  for(let i = 1; i < boardSize - xPos; i++){
    let foundTile = false;
    for(let j = 0; j < tileArr.length; j++){
      if(tileArr[j].boardY === yPos && tileArr[j].boardX === xPos + i){
        possWord = possWord + tileArr[j].char;
        newCalc = calcPoints(yPos, xPos + i, tileArr[j].pointVal);
        possPoints += newCalc.points;
        possMult *= newCalc.mult;
        foundTile = true;
        break;
      }
    }
    if(!foundTile){
      for(let j = 0; j < boardTiles.length; j++){
        if(boardTiles[j].boardY === yPos && boardTiles[j].boardX === xPos + i){
          possWord = possWord + boardTiles[j].char;
          newCalc = calcPoints(yPos, xPos + i, boardTiles[j].pointVal);
          possPoints += newCalc.points;
          possMult *= newCalc.mult;
          foundTile = true;
          break;
        }
      }
    }
    if(!foundTile){
      break;
    }
  }
  return {word: possWord, points: possPoints * possMult}
}

function checkVertWord(boardTiles, checkTile){
  let xPos = checkTile.boardX;
  let yPos = checkTile.boardY;
  let possWord = checkTile.char;
  let possPoints = 0;
  let possMult = 1;
  let newCalc = calcPoints(yPos, xPos, checkTile.pointVal);
  possPoints += newCalc.points;
  possMult *= newCalc.mult;
  
  for(let i = 1; i <= yPos; i++){
    let foundTile = false;
    for(let j = 0; j < tileArr.length; j++){
      if(tileArr[j].boardX === xPos && tileArr[j].boardY === yPos - i){
        possWord = tileArr[j].char + possWord;
        newCalc = calcPoints(yPos - i, xPos, tileArr[j].pointVal);
        possPoints += newCalc.points;
        possMult *= newCalc.mult;
        foundTile = true;
        break;
      }
    }
    if(!foundTile){
      for(let j = 0; j < boardTiles.length; j++){
        if(boardTiles[j].boardX === xPos && boardTiles[j].boardY === yPos - i){
          possWord = boardTiles[j].char + possWord;
          newCalc = calcPoints(yPos - i, xPos, boardTiles[j].pointVal);
          possPoints += newCalc.points;
          possMult *= newCalc.mult;
          foundTile = true;
          break;
        }
      }
    }
    if(!foundTile){
      break;
    }
  }
  for(let i = 1; i < boardSize - yPos; i++){
    let foundTile = false;
    for(let j = 0; j < tileArr.length; j++){
      if(tileArr[j].boardX === xPos && tileArr[j].boardY === yPos + i){
        possWord = possWord + tileArr[j].char;
        newCalc = calcPoints(yPos + i, xPos, tileArr[j].pointVal);
        possPoints += newCalc.points;
        possMult *= newCalc.mult;
        foundTile = true;
        break;
      }
    }
    if(!foundTile){
      for(let j = 0; j < boardTiles.length; j++){
        if(boardTiles[j].boardX === xPos && boardTiles[j].boardY === yPos + i){
          possWord = possWord + boardTiles[j].char;
          newCalc = calcPoints(yPos + i, xPos, boardTiles[j].pointVal);
          possPoints += newCalc.points;
          possMult *= newCalc.mult;
          foundTile = true;
          break;
        }
      }
    }
    if(!foundTile){
      break;
    }
  }
  return {word: possWord, points: possPoints * possMult}
}

function calcPoints(row, col, basePoints){
  let bonus = bonusUsedArr[row][col];
  let newPoints = basePoints;
  let newMult = 1;
  if(bonus === "tripWord"){
    newMult = 3;
  }
  else if(bonus === "tripLetter"){
    newPoints *= 3;
  }
  else if(bonus === "doubWord"){
    newMult = 2;
  }
  else if(bonus === "doubLetter"){
    newPoints *= 2;
  }
  return {points: newPoints, mult: newMult};
}

function returnToRack(){
  for(let i = 0; i < p1Tiles.length; i++){
    p1Tiles[i].x = rackPos[i].x;
    p1Tiles[i].y = rackPos[i].y;
    p1Tiles[i].boardX = -1;
    p1Tiles[i].boardY = -1;
    p1Tiles[i].onBoard = false;
    if(p1Tiles[i].isBlank){
      p1Tiles[i].char = " ";
    }
  }
  for(let i = 0; i < p2Tiles.length; i++){
    p2Tiles[i].x = rackPos[i].x;
    p2Tiles[i].y = rackPos[i].y;
    p2Tiles[i].boardX = -1;
    p2Tiles[i].boardY = -1;
    p2Tiles[i].onBoard = false;
    if(p2Tiles[i].isBlank){
      p2Tiles[i].char = " ";
    }
  }
  draggingTileIndex = -1;
}

function returnOne(){
  let rackIndices;
  let pTiles;
  if(playerTurn === 1){
    rackIndices = p1RackIndices;
    pTiles = p1Tiles;
  }
  else{
    rackIndices = p2RackIndices;
    pTiles = p2Tiles;
  }

  for(let i = 0; i < rackIndices.length; i++){
    if(!rackIndices[i]){
      let tempTile = pTiles[i];
      pTiles[i] = pTiles[draggingTileIndex];
      resetTile(pTiles[i], i);
      pTiles[draggingTileIndex] = tempTile;
      rackIndices[i] = true;
      draggingTileIndex = -1;
      break;
    }
  }
}

function resetTile(t, index){
  t.x = rackPos[index].x;
  t.y = rackPos[index].y;
  t.boardX = -1;
  t.boardY = -1;
  t.onBoard = false;
  if(t.isBlank){
    t.char = " ";
  }
}

function gameOver(){
  let origP1Score = p1Score;
  let origP2Score = p2Score;
  let alertMessage = "";
  if(p1Tiles.length === 0){
    for(let i = 0; i < p2Tiles.length; i++){
      p1Score += p2Tiles[i].pointVal;
      p2Score -= p2Tiles[i].pointVal;
    }
    if(p1Score > p2Score){
      alertMessage = "Player 1 receives " + (p1Score - origP1Score) + " points from Player 2's unused tiles.\nPlayer 2 loses " + (origP2Score - p2Score) + " points for unused tiles.\nFinal scores:\nPlayer 1: " + p1Score + "\nPlayer 2: " + p2Score + "\nPlayer 1 wins!";
    }
    else if(p2Score > p1Score){
      alertMessage = "Player 1 receives " + (p1Score - origP1Score) + " points from Player 2's unused tiles.\nPlayer 2 loses " + (origP2Score - p2Score) + " points for unused tiles.\nFinal scores:\nPlayer 1: " + p1Score + "\nPlayer 2: " + p2Score + "\nPlayer 2 wins!";
    }
    else if(origP1Score > origP2Score){
      alertMessage = "Final scores:\nPlayer 1: " + origP1Score + "\nPlayer 2: " + origP2Score + "\nPlayer 1 wins!";
    }
    else if(origP2Score > origP1Score){
      alertMessage = "Final scores:\nPlayer 1: " + origP1Score + "\nPlayer 2: " + origP2Score + "\nPlayer 2 wins!";
    }
    else{
      alertMessage = "Final scores:\nPlayer 1: " + origP1Score + "\nPlayer 2: " + origP2Score + "\nPlayer 1 and Player 2 tie!";
    }
  }
  else if(p2Tiles.length === 0){
    for(let i = 0; i < p1Tiles.length; i++){
      p2Score += p1Tiles[i].pointVal;
      p1Score -= p1Tiles[i].pointVal;
    }
    if(p1Score > p2Score){
      alertMessage = "Player 2 receives " + (p2Score - origP2Score) + " points from Player 1's unused tiles.\nPlayer 1 loses " + (origP1Score - p1Score) + " points for unused tiles.\nFinal scores:\nPlayer 1: " + p1Score + "\nPlayer 2: " + p2Score + "\nPlayer 1 wins!";
    }
    else if(p2Score > p1Score){
      alertMessage = "Player 2 receives " + (p2Score - origP2Score) + " points from Player 1's unused tiles.\nPlayer 1 loses " + (origP1Score - p1Score) + " points for unused tiles.\nFinal scores:\nPlayer 1: " + p1Score + "\nPlayer 2: " + p2Score + "\nPlayer 2 wins!";
    }
    else if(origP1Score > origP2Score){
      alertMessage = "Final scores:\nPlayer 1: " + origP1Score + "\nPlayer 2: " + origP2Score + "\nPlayer 1 wins!";
    }
    else if(origP2Score > origP1Score){
      alertMessage = "Final scores:\nPlayer 1: " + origP1Score + "\nPlayer 2: " + origP2Score + "\nPlayer 2 wins!";
    }
    else{
      alertMessage = "Final scores:\nPlayer 1: " + origP1Score + "\nPlayer 2: " + origP2Score + "\nPlayer 1 and Player 2 tie!";
    }
  }
  else{
    for(let i = 0; i < p1Tiles.length; i++){
      p1Score -= p1Tiles[i].pointVal;
    }
    for(let i = 0; i < p2Tiles.length; i++){
      p2Score -= p2Tiles[i].pointVal;
    }
    if(p1Score > p2Score){
      alertMessage = "Player 1 loses " + (origP1Score - p1Score) + " points for unused tiles.\nPlayer 2 loses " + (origP2Score - p2Score) + " points for unused tiles.\nFinal scores:\nPlayer 1: " + p1Score + "\nPlayer 2: " + p2Score + "\nPlayer 1 wins!";
    }
    else if(p2Score > p1Score){
      alertMessage = "Player 1 loses " + (origP1Score - p1Score) + " points for unused tiles.\nPlayer 2 loses " + (origP2Score - p2Score) + " points for unused tiles.\nFinal scores:\nPlayer 1: " + p1Score + "\nPlayer 2: " + p2Score + "\nPlayer 2 wins!";
    }
    else if(origP1Score > origP2Score){
      alertMessage = "Final scores:\nPlayer 1: " + origP1Score + "\nPlayer 2: " + origP2Score + "\nPlayer 1 wins!";
    }
    else if(origP2Score > origP1Score){
      alertMessage = "Final scores:\nPlayer 1: " + origP1Score + "\nPlayer 2: " + origP2Score + "\nPlayer 2 wins!";
    }
    else{
      alertMessage = "Final scores:\nPlayer 1: " + origP1Score + "\nPlayer 2: " + origP2Score + "\nPlayer 1 and Player 2 tie!";
    }
  }
  alert(alertMessage);
  noLoop();
  return;
}

async function setup() {
  dictionary = await loadStrings("dictionary.txt");
  createCanvas(cWidth, cHeight);

  bgColor = color(210, 210, 210);
  tripWordColor = color(230, 0, 0);
  doubWordColor = color(255, 160, 160);
  tripLetterColor = color(0, 0, 230);
  doubLetterColor = color(160, 160, 255);
  boardColor = color(227, 218, 186);
  starColor = color(255, 210, 210);
  starSymbolColor = color(100, 100, 100);
  hideBtnColor = color(139, 252, 218);
  subBtnColor = color(139, 252, 218);
  retBtnColor = color(139, 252, 218);
  swapBtnColor = color(139, 252, 218);
  passBtnColor = color(139, 252, 218);
  swappingTextColor = color(255, 0, 0);

  for(let i = 0; i < boardSize; i++){
    let rowArr = [];
    for(let j = 0; j < boardSize; j++){
      rowArr.push("");
    }
    bonusDrawArr.push(rowArr);
  }
  bonusDrawArr[7][7] = "star";
  bonusDrawArr[0][0] = "tripWord";
  bonusDrawArr[0][7] = "tripWord";
  bonusDrawArr[0][14] = "tripWord";
  bonusDrawArr[7][0] = "tripWord";
  bonusDrawArr[7][14] = "tripWord";
  bonusDrawArr[14][0] = "tripWord";
  bonusDrawArr[14][7] = "tripWord";
  bonusDrawArr[14][14] = "tripWord";
  bonusDrawArr[1][5] = "tripLetter";
  bonusDrawArr[1][9] = "tripLetter";
  bonusDrawArr[5][1] = "tripLetter";
  bonusDrawArr[5][5] = "tripLetter";
  bonusDrawArr[5][9] = "tripLetter";
  bonusDrawArr[5][13] = "tripLetter";
  bonusDrawArr[9][1] = "tripLetter";
  bonusDrawArr[9][5] = "tripLetter";
  bonusDrawArr[9][9] = "tripLetter";
  bonusDrawArr[9][13] = "tripLetter";
  bonusDrawArr[13][5] = "tripLetter";
  bonusDrawArr[13][9] = "tripLetter";
  bonusDrawArr[1][1] = "doubWord";
  bonusDrawArr[1][13] = "doubWord";
  bonusDrawArr[2][2] = "doubWord";
  bonusDrawArr[2][12] = "doubWord";
  bonusDrawArr[3][3] = "doubWord";
  bonusDrawArr[3][11] = "doubWord";
  bonusDrawArr[4][4] = "doubWord";
  bonusDrawArr[4][10] = "doubWord";
  bonusDrawArr[10][4] = "doubWord";
  bonusDrawArr[10][10] = "doubWord";
  bonusDrawArr[11][3] = "doubWord";
  bonusDrawArr[11][11] = "doubWord";
  bonusDrawArr[12][2] = "doubWord";
  bonusDrawArr[12][12] = "doubWord";
  bonusDrawArr[13][1] = "doubWord";
  bonusDrawArr[13][13] = "doubWord";
  bonusDrawArr[0][3] = "doubLetter";
  bonusDrawArr[0][11] = "doubLetter";
  bonusDrawArr[2][6] = "doubLetter";
  bonusDrawArr[2][8] = "doubLetter";
  bonusDrawArr[3][0] = "doubLetter";
  bonusDrawArr[3][7] = "doubLetter";
  bonusDrawArr[3][14] = "doubLetter";
  bonusDrawArr[6][2] = "doubLetter";
  bonusDrawArr[6][6] = "doubLetter";
  bonusDrawArr[6][8] = "doubLetter";
  bonusDrawArr[6][12] = "doubLetter";
  bonusDrawArr[7][3] = "doubLetter";
  bonusDrawArr[7][11] = "doubLetter";
  bonusDrawArr[8][2] = "doubLetter";
  bonusDrawArr[8][6] = "doubLetter";
  bonusDrawArr[8][8] = "doubLetter";
  bonusDrawArr[8][12] = "doubLetter";
  bonusDrawArr[11][0] = "doubLetter";
  bonusDrawArr[11][7] = "doubLetter";
  bonusDrawArr[11][14] = "doubLetter";
  bonusDrawArr[12][6] = "doubLetter";
  bonusDrawArr[12][8] = "doubLetter";
  bonusDrawArr[14][3] = "doubLetter";
  bonusDrawArr[14][11] = "doubLetter";
  bonusUsedArr = structuredClone(bonusDrawArr);

  for(let i = 0; i < 7; i++){
    let randTileIndex = Math.floor(Math.random() * tileBag.length);
    p1Tiles.push(new tile(rackPos[i].x, rackPos[i].y, tileBag[randTileIndex]));
    if(p1Tiles[p1Tiles.length - 1].char === " "){
      p1Tiles[p1Tiles.length - 1].isBlank = true;
    }
    p1RackIndices.push(true);
    tileBag.splice(randTileIndex, 1);
  }
  for(let i = 0; i < 7; i++){
    let randTileIndex = Math.floor(Math.random() * tileBag.length);
    p2Tiles.push(new tile(rackPos[i].x, rackPos[i].y, tileBag[randTileIndex]));
    if(p2Tiles[p2Tiles.length - 1].char === " "){
      p2Tiles[p2Tiles.length - 1].isBlank = true;
    }
    p2RackIndices.push(true);
    tileBag.splice(randTileIndex, 1);
  }
}

function star(x, y, radius1, radius2, npoints){
  let angle = TWO_PI / npoints;
  let halfAngle = angle / 2.0;
  beginShape();
  for (let a = 0; a < TWO_PI; a += angle){
    let sx = x + cos(a - 0.305) * radius2;
    let sy = y + sin(a - 0.305) * radius2;
    vertex(sx, sy);
    sx = x + cos(a + halfAngle - 0.305) * radius1;
    sy = y + sin(a + halfAngle - 0.305) * radius1;
    vertex(sx, sy);
  }
  endShape(CLOSE);
}

function draw() {
  background(bgColor);
  textStyle(NORMAL);
  textAlign(CENTER, CENTER);
  for(let i = 0; i < boardSize; i++){
    for(let j = 0; j < boardSize; j++){
      let squareTextColor = "black";
      let squareText = "";
      if(bonusDrawArr[i][j] === "star"){
        fill(starColor);
      }
      else if(bonusDrawArr[i][j] === "tripWord"){
        fill(tripWordColor);
        squareTextColor = "white";
        squareText = "TRIPLE\nWORD";
      }
      else if(bonusDrawArr[i][j] === "tripLetter"){
        fill(tripLetterColor);
        squareTextColor = "white";
        squareText = "TRIPLE\nLETTER";
      }
      else if(bonusDrawArr[i][j] === "doubWord"){
        fill(doubWordColor);
        squareText = "DOUBLE\nWORD";
      }
      else if(bonusDrawArr[i][j] === "doubLetter"){
        fill(doubLetterColor);
        squareText = "DOUBLE\nLETTER";
      }
      else{
        fill(boardColor);
      }
      square(i * tileSize + horizMargin, j * tileSize + topMargin, tileSize);
      fill(squareTextColor);
      textSize(tileSize * 0.225);
      textStyle(BOLD);
      text(squareText, (i + 0.5) * tileSize + horizMargin, (j + 0.5) * tileSize + topMargin);
      push();
      noStroke();
      fill(starSymbolColor);
      star(tileSize * 7.5 + horizMargin, tileSize * 7.5 + topMargin, 4.5, 12, 5);
      pop();
    }
  }

  fill(hideBtnColor);
  rect(hideBtnX, hideBtnY, hideBtnWidth, hideBtnHeight);
  fill(subBtnColor);
  rect(subBtnX, subBtnY, subBtnWidth, subBtnHeight);
  fill(retBtnColor);
  rect(retBtnX, retBtnY, retBtnWidth, retBtnHeight);
  fill(swapBtnColor);
  rect(swapBtnX, swapBtnY, swapBtnWidth, swapBtnHeight);
  fill(passBtnColor);
  rect(passBtnX, passBtnY, passBtnWidth, passBtnHeight);
  fill("black");
  textStyle(NORMAL);
  textSize(hideBtnHeight * 0.6);
  hideBtnText = tilesHidden ? "SHOW" : "HIDE";
  text(hideBtnText, hideBtnX + (hideBtnWidth / 2), hideBtnY + (hideBtnHeight / 2));
  text(subBtnText, subBtnX + (subBtnWidth / 2), subBtnY + (subBtnHeight / 2));
  text(retBtnText, retBtnX + (retBtnWidth / 2), retBtnY + (retBtnHeight / 2));
  text(swapBtnText, swapBtnX + (swapBtnWidth / 2), swapBtnY + (swapBtnHeight / 2));
  text(passBtnText, passBtnX + (passBtnWidth / 2), passBtnY + (passBtnHeight / 2));

  textAlign(LEFT, CENTER);
  text(playerTurnText, passBtnX + passBtnWidth + (tileSize * 0.75), hideBtnY + (hideBtnHeight / 2));
  textAlign(LEFT, TOP);
  text("Player 1 Score: " + p1Score, passBtnX + passBtnWidth + (tileSize * 0.75), hideBtnY + hideBtnHeight + hideBtnVertMargin);
  text("Player 2 Score: " + p2Score, passBtnX + passBtnWidth + (tileSize * 0.75), hideBtnY + hideBtnHeight + (1.5 * hideBtnVertMargin) + textSize());
  text("Tiles in bag: " + tileBag.length, horizMargin, rackPos[0].y + tileSize + (hideBtnVertMargin * 1.2));
  if(swapping){
    textAlign(CENTER, TOP);
    fill(swappingTextColor);
    text("Swapping tiles: " + numSwapSelected + " selected", cWidth / 2, rackPos[0].y + tileSize + (hideBtnVertMargin * 1.2));
    text("Left click SWAP button to perform swap, space bar to turn off", cWidth / 2, rackPos[0].y + tileSize + (hideBtnVertMargin * 1.2) + (textSize() * 1.385));
  }

  textAlign(CENTER, CENTER);
  for(let i = 0; i < tileArr.length; i++){
    tileArr[i].draw();
  }
  if(playerTurn === 1){
    for(let i = 0; i < p1Tiles.length; i++){
      p1Tiles[i].draw();
    }
    if(draggingTileIndex !== -1){
      p1Tiles[draggingTileIndex].x = mouseX - dragOffX;
      p1Tiles[draggingTileIndex].y = mouseY - dragOffY;
      p1Tiles[draggingTileIndex].draw();
    }
  }
  else{
    for(let i = 0; i < p2Tiles.length; i++){
      p2Tiles[i].draw();
    }
    if(draggingTileIndex !== -1){
      p2Tiles[draggingTileIndex].x = mouseX - dragOffX;
      p2Tiles[draggingTileIndex].y = mouseY - dragOffY;
      p2Tiles[draggingTileIndex].draw();
    }
  }

  if(tilesHidden){
    fill("black");
    rect(hideBtnX, hideBtnY + hideBtnHeight + hideBtnVertMargin, (tileSize * 7) + ((horizMargin / 2) * 6), tileSize);
  }

  if(mouseX > hideBtnX && mouseX < hideBtnX + hideBtnWidth && mouseY > hideBtnY && mouseY < hideBtnY + hideBtnHeight){
    hideBtnColor = color(171, 255, 233);
  }
  else if(mouseX > subBtnX && mouseX < subBtnX + subBtnWidth && mouseY > subBtnY && mouseY < subBtnY + subBtnHeight){
    subBtnColor = color(171, 255, 233);
  }
  else if(mouseX > retBtnX && mouseX < retBtnX + retBtnWidth && mouseY > retBtnY && mouseY < retBtnY + retBtnHeight){
    retBtnColor = color(171, 255, 233);
  }
  else if(mouseX > swapBtnX && mouseX < swapBtnX + swapBtnWidth && mouseY > swapBtnY && mouseY < swapBtnY + swapBtnHeight){
    swapBtnColor = color(171, 255, 233);
  }
  else if(mouseX > passBtnX && mouseX < passBtnX + passBtnWidth && mouseY > passBtnY && mouseY < passBtnY + passBtnHeight){
    passBtnColor = color(171, 255, 233);
  }
  else{
    hideBtnColor = color(139, 252, 218);
    subBtnColor = color(139, 252, 218);
    retBtnColor = color(139, 252, 218);
    swapBtnColor = color(139, 252, 218);
    passBtnColor = color(139, 252, 218);
  }
}