import { GoogleGenAI } from "@google/genai";
import { Job } from "../models/job.model.js";

export const chatWithBot = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message?.trim()) {
      return res.status(400).json({ success: false, message: "Message is required" });
    }

    // 1. Live DB jobs fetch karein (sirf zaroori fields)
    const jobs = await Job.find()
      .populate("company", "name location")
      .select("title location salary jobType position experience company")
      .sort({ createdAt: -1 })
      .limit(30)
      .lean();

    // 2. Gemini client initialize karein
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    // 3. System prompt + user message bhejein
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: message.trim(),
      config: {
        systemInstruction: `You are the Job Portal AI assistant. Answer concisely and only recommend jobs from this live database list: ${JSON.stringify(jobs)}`,
      },
    });

    return res.status(200).json({
      success: true,
      reply: response.text,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Chatbot error" });
  }
};