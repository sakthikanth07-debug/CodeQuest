import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config({ quiet: true });

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

export default ai;
