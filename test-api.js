import p5 from "node-p5";
function sketch(p) {
    p.setup = () => {
        let canvas = p.createCanvas(200, 200);
        setTimeout(() => {
            p.saveCanvas(canvas, 'myCanvas', 'png').then(filename => {
                console.log(`saved the canvas as ${filename}`);
            });
        }, 100);
    }
    p.draw = () => {
        p.background(50);
        p.text('hello world!', 50, 100);
    }
}

let p5Instance = p5.createSketch(sketch);






const response = await fetch(
    "https://scrabbysite.vercel.app/api/draw",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            width: 512,
            height: 512
        })
    }
);
if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
}
const data = await response.json();



console.log(data.id);