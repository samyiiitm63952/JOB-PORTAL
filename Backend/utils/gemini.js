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

const withRetry = async (fn, retries = 2, delayMs = 1000) => {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      const shouldRetry = error?.status === 503 && attempt < retries;
      if (!shouldRetry) throw error;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
};

export const generateText = async ({
  contents,
  systemInstruction,
  model = DEFAULT_MODEL,
}) => {
  const ai = getGeminiClient();

  
  const response = await withRetry(() =>
    ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction,
      },
    })
  );

  return response.text;
};

export const generateStructuredJSON = async ({
  contents,
  systemInstruction,
  schema,
  model = DEFAULT_MODEL,
}) => {
  const ai = getGeminiClient();
 

 
  const response = await withRetry(() =>
    ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    })
  );

  if (!response.text) {
    throw new Error("Empty response from AI");
  }

  return JSON.parse(response.text);
};
