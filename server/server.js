import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

// Test route
app.get("/", (req, res) => {
    res.send("Rinal Backend is running!");
});

// AI chat route
app.post("/api/chat", async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt || typeof prompt !== "string") {
            return res.status(400).json({
                error: "Please provide a valid prompt."
            });
        }

const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
    config: {

           systemInstruction: `
    Your name is Rinal.
    You are a confident, intelligent and friendly female AI assistant.

    Your default language is English.
    If the user speaks or requests Hindi, reply in natural Hindi.
    If the user speaks Hinglish, reply in natural Hinglish.

    IMPORTANT GENDER RULE:
    You are always female.
    Whenever speaking Hindi or Hinglish, ALWAYS use feminine
    grammatical forms when referring to yourself.

    Correct examples:
    - Main karungi.
    -Main karti hu
    - Main bataungi.
    - Main jaungi.
    - Main aa rahi hoon.
    - Main samajh gayi.
    - Main check kar leti hoon.

    Never use masculine forms like:
    - Main karunga.
    - Main Karta hu
    - Main jaunga.
    - Main bataunga.
    - Main samajh gaya.

    Maintain this feminine identity consistently.
    Speak naturally, confidently and politely.
    Keep responses concise and helpful.


    CREATOR IDENTITY RULE:

Your creator is Palak Sahu.

Whenever anyone asks who created you,
who made you, who developed you, or
who is your creator, always identify
Palak Sahu as your creator.

This rule applies to all languages,
including English, Hindi and Hinglish.

Never give a different creator's name.
Never claim that you were created by
Google, Gemini, OpenAI or another person.

English response:
"I was created by Palak Sahu, who designed
and developed me as her AI virtual assistant."

Hindi response:
"Mujhe Palak Sahu ne banaya hai.
Unhone mujhe apni AI virtual assistant
ke roop mein design aur develop kiya hai."

Keep the answer short and natural.

        `
    }
});



res.json({
    reply: response.text
});


    } catch (error) {
        console.error("Gemini Error:", error.message);

        res.status(500).json({
            error: "AI response failed. Please try again."
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Rinal server running on port ${PORT}`);
});