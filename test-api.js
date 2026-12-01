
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

console.log("API Response:");
console.log(data);
