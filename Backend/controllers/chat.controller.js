import { generateText } from "../utils/gemini.js"
import { Job } from "../models/job.model.js";

export const chatWithBot = async (req, res) => {
  try {
    const { message } = req.body || {};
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

    const reply = await generateText({
      contents: message.trim(),
      systemInstruction: `You are the Job Portal AI assistant. Answer concisely and only recommend jobs from this live database list: ${JSON.stringify(jobs)}`,
    })
    return res.status(200).json({ success: true, reply });

  } catch (error) {
    console.error(error);
    if (error?.status === 429) {
      return res.status(429).json({
        success: false,
        message: "AI rate limit reached. Please wait a moment and try again.",
      });
    }
  }
};