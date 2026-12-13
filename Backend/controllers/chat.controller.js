import { generateStructuredJSON,Type } from "../utils/gemini.js"
import { Job } from "../models/job.model.js";
import jwt from "jsonwebtoken";
import {User} from "../models/user.model.js"



export const chatWithBot = async (req, res) => {
  const { message,history=[] } = req.body || {};
    if (!message?.trim()) {
      return res.status(400).json({ success: false, message: "Message is required" });
    }
  let userContext = "";
  if(req.cookies?.token){
    try{
      const decoded = jwt.verify(req.cookies.token,process.env.JWT_SECRET);
      const user = await User.findById(decoded.userId).select("fullname profile.skills").lean()
      if(user){
        userContext = "These are logged-in user's skills you have to prioritize jobs according to their skills "+JSON.stringify(user);
      }
    }catch(e){
      console.log(e);
    }
  }
  try {
    
    

    // 1. Live DB jobs fetch karein (sirf zaroori fields)
    const jobs = await Job.find()
      .populate("company", "name location")
      .select("title location salary jobType position experience company")
      .sort({ createdAt: -1 })
      .limit(30)
      .lean();

    const contents = [];
    if(Array.isArray(history)){
      const lastSix = history.slice(-6);

      for(const msg of lastSix){
        if(!msg?.text?.trim())continue;
        contents.push({
          role:msg.role === "bot"? "model" :"user",
          parts:[{text:msg.text.trim()}]
        })
      }
    }
    contents.push({
      role:"user",
      parts:[{text:message.trim()}]
    })

    const aiResult = await generateStructuredJSON({
      contents,
      systemInstruction: `You are the Job Portal AI assistant. Answer concisely and only recommend jobs from this live database list. Return their exact _id values in recommendedJobIds:  ${JSON.stringify(jobs)}  ${userContext}`,
      schema: {
        type: Type.OBJECT,
        properties: {
          reply: { type: Type.STRING },
          recommendedJobIds: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ["reply", "recommendedJobIds"],
      },
    });

    const ids = aiResult.recommendedJobIds || [];
    const recommendedJobs = jobs.filter((job) => ids.includes(String(job._id)));

    return res.status(200).json({
      success: true,
      reply: aiResult.reply,
      recommendedJobs,
    });
    

  } catch (error) {
    console.error(error);
    if (error?.status === 429) {
      return res.status(429).json({
        success: false,
        message: "AI rate limit reached. Please wait a moment and try again.",
      });
    }
    if(error?.status === 503){
      return res.status(503).json({
        success:false,
        message:"Ai is temporarily busy Please try again in a few seconds"
      })
    }
        return res.status(500).json({
      success: false,
      message: "Chatbot error",
    });
  }
};