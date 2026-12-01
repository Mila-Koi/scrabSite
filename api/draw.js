export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Only POST requests are supported"
	  console.log("Meow");
    });
  }

  const { width, height } = req.body;

  return res.status(200).json({
    message: "Your API is working!",
    width,
    height
  });
}
