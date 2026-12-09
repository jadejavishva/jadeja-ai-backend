const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("JADEJA AI Backend is Online!");
});

app.post("/chat", async (req, res) => {
  const message = req.body.message;

  if (!message) {
    return res.status(400).json({ reply: "કંઈક લખો." });
  }

  res.json({
    reply: "નમસ્તે! હું JADEJA AI છું. તમે પૂછ્યું: " + message
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("JADEJA AI running on port " + PORT);
});
