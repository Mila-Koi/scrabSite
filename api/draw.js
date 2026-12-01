export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Only POST requests are supported"
    });
  }


  return res.status(200).json({
	id: req.body,
    taco: "MEOW!!!"
  });
}
