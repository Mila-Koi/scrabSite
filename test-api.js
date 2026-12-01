import fs from "node:fs/promises";

const response = await fetch(
    "https://scrabbysite.vercel.app/api/draw",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            playerTurn: 1,
            p1Score: 0,
			p2Score: 0,
            tileArr: [],
			bagNum: 0
        })
    }
);

if(!response.ok){
    const error = await response.text();
    throw new Error(`API Error: ${response.status} - ${error}`);
}

const imageBuffer = Buffer.from(await response.arrayBuffer());

await fs.writeFile("api-image.png", imageBuffer);

console.log("Image saved as api-image.png");