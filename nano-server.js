// nano-server.js
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { CONFIG } from "./config.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/ai-plan", async (req, res) => {
    const { userCommand, scanData } = req.body;

    // Yaha AI API call karenge (OpenAI/Groq)
    const prompt = `
Website Elements:
${JSON.stringify(scanData, null, 2)}

User Command: "${userCommand}"
Generate step-by-step plan.
`;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${CONFIG.AI_API_KEY}`
        },
        body: JSON.stringify({
            model: CONFIG.MODEL,
            messages: [{ role: "user", content: prompt }]
        })
    });

    const data = await response.json();
    res.json({ plan: data.choices[0].message.content });
});

app.listen(3000, () => console.log("Nano Web Agent server running on port 3000"));
