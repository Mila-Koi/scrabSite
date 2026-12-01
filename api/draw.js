
import p5 from 'node-p5';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

const arialFont = p5.loadFont({
    path: path.join(process.cwd(), 'fonts', 'arial.ttf'),
    family: 'Arial'
});

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({
            error: 'Only POST requests are supported'
        });
    }

    try {
        // Read parameters from the API request
        const {
            width = 512,
            height = 512,
            background = 50,
            text = 'Hello world!'
        } = req.body ?? {};

        // Basic input validation
        if (
            !Number.isInteger(width) ||
            !Number.isInteger(height) ||
            width < 1 ||
            height < 1 ||
            width > 2048 ||
            height > 2048
        ) {
            return res.status(400).json({
                error: 'Width and height must be integers between 1 and 2048.'
            });
        }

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
                    canvas = p.createCanvas(width, height);
                    p.noLoop();
                };

                p.draw = async () => {
                    try {
                        p.background(background);

                        p.fill(255);
						p.textFont(arialFont);
						p.textSize(24);
						p.textAlign(p.LEFT, p.TOP);
						p.text(text, 50, 100);

                        const filename = await p.saveCanvas(
                            canvas,
                            outputPath,
                            'png'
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
        res.setHeader('Content-Type', 'image/png');
        res.setHeader('Content-Length', imageBuffer.length);

        return res.status(200).send(imageBuffer);

    } catch (error) {
        console.error('Drawing error:', error);

        return res.status(500).json({
            error: 'Failed to generate image'
        });
    }
}
