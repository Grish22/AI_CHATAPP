const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const aiResponse = await axios.post(
      "http://localhost:8000/ai",
      { message }
    );

    res.json({ reply: aiResponse.data.reply });

  } catch (error) {
    res.status(500).json({ error: "AI service failed" });
  }
});

app.listen(5000, () => {
  console.log("Node server running on port 5000");
});
