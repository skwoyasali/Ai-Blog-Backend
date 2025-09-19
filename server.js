import express from "express";
import axios from "axios";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();

app.use(express.json());
app.use(
  cors({
    origin: ["http://127.0.0.1:5500", "http://localhost:5500", "https://skwoyasali.github.io/Ai-Blog/",process.env.frontend_url],
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.post("/api/generate", async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: process.env.model,
        messages: [
          {
            role: "system",
            content: "You are a helpful assistant that writes blogs.",
          },
          { role: "user", content: `Write a ~1000-word blog on: ${prompt}` },
        ],
        max_tokens: 1200,
        stream: false, // ✅ ensure non-streaming response
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("📡 Status from OpenRouter:", response.status);
    const blogContent = response.data.choices[0].message.content;
    res.json({ blog: blogContent });
  } catch (err) {
    console.error("❌ Error:", err.response?.data || err.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(5000, () =>
  console.log("✅ Backend running on http://localhost:5000")
);
