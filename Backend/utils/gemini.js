import { GoogleGenAI, Type } from "@google/genai";

export { Type };

export const DEFAULT_MODEL = "gemini-3.5-flash-lite";

let aiInstance = null;

const getGeminiClient = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error(
      "GEMINI_API_KEY is missing. Please configure it in your environment."
    );
  }

  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });
  }

  return aiInstance;
};

export const generateText = async ({
  contents,
  systemInstruction,
  model = DEFAULT_MODEL,
}) => {
  const ai = getGeminiClient();

  const response = await ai.models.generateContent({
    model,
    contents,
    config: {
      systemInstruction,
    },
  });

  return response.text;
};

export const generateStructuredJSON = async ({
  contents,
  systemInstruction,
  schema,
  model = DEFAULT_MODEL,
}) => {
  const ai = getGeminiClient();

  const response = await ai.models.generateContent({
    model,
    contents,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: schema,
    },
  });

  return JSON.parse(response.text);
};
