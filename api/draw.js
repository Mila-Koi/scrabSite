import p5 from "node-p5";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { randomUUID } from "node:crypto";

const arialFont = p5.loadFont({
    path: path.join(process.cwd(), "fonts", "arial.TTF"),
    family: "Arial"
});

let cWidth = 500;
let boardSize = 15;
let tileSize = Math.floor(cWidth / (boardSize + 1));
let horizMargin = (cWidth - (tileSize * boardSize)) / 2;
let topMargin = horizMargin;
let botMargin = tileSize * 4;
let cHeight = topMargin + (boardSize * tileSize) + botMargin;
let bonusDrawArr = [];
let bgColor;
let tripWordColor;
let doubWordColor;
let tripLetterColor;
let doubLetterColor;
let boardColor;
let starColor;
let starSymbolColor;

function star(x, y, radius1, radius2, npoints){
  let angle = (Math.PI * 2) / npoints;
  let halfAngle = angle / 2.0;
  p.beginShape();
  for (let a = 0; a < (Math.PI * 2); a += angle){
    let sx = x + cos(a - 0.305) * radius2;
    let sy = y + sin(a - 0.305) * radius2;
    p.vertex(sx, sy);
    sx = x + cos(a + halfAngle - 0.305) * radius1;
    sy = y + sin(a + halfAngle - 0.305) * radius1;
    p.vertex(sx, sy);
  }
  p.endShape(CLOSE);
}

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Only POST requests are supported"
        });
    }

    try {
        // Read parameters from the API request
        const {
			playerTurn = 1,
            p1Score = 0,
			p2Score = 0,
            tileArr = [],
			bagNum = 0
        } = req.body ?? {};


        // Create a unique temporary filename
        const outputPath = path.join(
            os.tmpdir(),
            `drawing-${randomUUID()}`
        );

        // Render the p5 sketch and save the resulting image
        const imagePath = await new Promise((resolve, reject) => {
            const sketch = (p) => {
                let canvas;

                p.setup = () => {
                      canvas = p.createCanvas(cWidth, cHeight);

					  bgColor = p.color(210, 210, 210);
					  tripWordColor = p.color(230, 0, 0);
					  doubWordColor = p.color(255, 160, 160);
					  tripLetterColor = p.color(0, 0, 230);
					  doubLetterColor = p.color(160, 160, 255);
					  boardColor = p.color(227, 218, 186);
					  starColor = p.color(255, 210, 210);
					  starSymbolColor = p.color(100, 100, 100);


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
                };

                p.draw = async () => {
                    try {
                        p.background(bgColor);

						p.background(bgColor);
						p.textStyle(p.NORMAL);
						p.textAlign(p.CENTER, p.CENTER);
						for(let i = 0; i < boardSize; i++){
							for(let j = 0; j < boardSize; j++){
								let squareTextColor = "black";
								let squareText = "";
								if(bonusDrawArr[i][j] === "star"){
									p.fill(starColor);
								}
								else if(bonusDrawArr[i][j] === "tripWord"){
									p.fill(tripWordColor);
									squareTextColor = "white";
									squareText = "TRIPLE\nWORD";
								}
								else if(bonusDrawArr[i][j] === "tripLetter"){
									p.fill(tripLetterColor);
									squareTextColor = "white";
									squareText = "TRIPLE\nLETTER";
								}
								else if(bonusDrawArr[i][j] === "doubWord"){
									p.fill(doubWordColor);
									squareText = "DOUBLE\nWORD";
								}
								else if(bonusDrawArr[i][j] === "doubLetter"){
									p.fill(doubLetterColor);
									squareText = "DOUBLE\nLETTER";
								}
								else{
									p.fill(boardColor);
								}
								p.square(i * tileSize + horizMargin, j * tileSize + topMargin, tileSize);
								p.fill(squareTextColor);
								p.textSize(tileSize * 0.225);
								p.textStyle(p.BOLD);
								p.text(squareText, (i + 0.5) * tileSize + horizMargin, (j + 0.5) * tileSize + topMargin);
							}
						}

						let starX = tileSize * 7.5 + horizMargin;
						let starY = tileSize * 7.5 + topMargin;
						let radius1 = 4.5;
						let radius2 = 12;
						let npoints = 5;
						p.push();
						p.noStroke();
						p.fill(starSymbolColor);
						let angle = (Math.PI * 2) / npoints;
						let halfAngle = angle / 2.0;
						p.beginShape();
						for (let a = 0; a < (Math.PI * 2); a += angle){
							let sx = starX + Math.cos(a - 0.305) * radius2;
							let sy = starY + Math.sin(a - 0.305) * radius2;
							p.vertex(sx, sy);
							sx = starX + Math.cos(a + halfAngle - 0.305) * radius1;
							sy = starY + Math.sin(a + halfAngle - 0.305) * radius1;
							p.vertex(sx, sy);
						}
						p.endShape(p.CLOSE);
						p.pop();

			
						p.textAlign(p.LEFT, p.CENTER);
						p.text("Player turn: " + playerTurn, passBtnX + passBtnWidth + (tileSize * 0.75), hideBtnY + (hideBtnHeight / 2));
						p.textAlign(p.LEFT, p.TOP);
						p.text("Player 1 Score: " + p1Score, passBtnX + passBtnWidth + (tileSize * 0.75), hideBtnY + hideBtnHeight + hideBtnVertMargin);
						p.text("Player 2 Score: " + p2Score, passBtnX + passBtnWidth + (tileSize * 0.75), hideBtnY + hideBtnHeight + (1.5 * hideBtnVertMargin) + textSize());
						//p.text("Tiles in bag: " + tileBag.length, horizMargin, rackPos[0].y + tileSize + (hideBtnVertMargin * 1.2));

						p.textAlign(p.CENTER, p.CENTER);
						for(let i = 0; i < tileArr.length; i++){
							//tileArr[i].draw();
						}





































                        const filename = await p.saveCanvas(
                            canvas,
                            outputPath,
                            "png"
                        );

                        resolve(filename);
                    } catch (error) {
                        reject(error);
                    }
                };
            };

            p5.createSketch(sketch);
        });

        // Read the saved image
        const imageBuffer = await fs.readFile(imagePath);

        // Send the PNG directly to the API caller
        res.setHeader("Content-Type", "image/png");
        res.setHeader("Content-Length", imageBuffer.length);

        return res.status(200).send(imageBuffer);

    } catch (error) {
        console.error("Drawing error:", error);

        return res.status(500).json({
            error: "Failed to generate image"
        });
    }
}
