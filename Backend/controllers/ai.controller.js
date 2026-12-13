import {generateStructuredJSON,Type} from "../utils/gemini.js"

export const parseResume = async(req,res)=>{
    try{
        if(!req.file || req.file.mimetype!=="application/pdf" || req.file.size > 5*1024*1024){
            return res.status(400).json({
                success:false,
                message:"Something went wrong with your pdf"
            })
        }
        const mypdf = req.file.buffer.toString("base64");
        const response =await generateStructuredJSON({
            contents: [
                { inlineData: { mimeType: "application/pdf", data: mypdf } },
                { text: "Extract a concise 2-sentence bio and a clean array of technical skills from this resume" }
            ],
            systemInstruction: "You are an ATS resume parser. Only extract real skills and a short professional bio present in the resume.",
            schema: {
                type: Type.OBJECT,
                properties: {
                    bio: { type: Type.STRING },
                    skills: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ["bio", "skills"],
            },
        })
    return res.status(200).json({
        success:true,
        message:"Welcome to job portal",
        bio: response.bio || "",
        skills:response.skills|| []
    })
    }catch(err){
        console.error(err);
        return res.status(err?.status || 500).json({
            message:"Something went wrong",
            success:false
        })
    }
}