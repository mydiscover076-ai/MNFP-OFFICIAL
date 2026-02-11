
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getGeminiResponse = async (prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [...history, { role: 'user', parts: [{ text: prompt }] }],
    config: {
      systemInstruction: "You are MNFP Assistant, a high-end AI concierge for a premium business ecosystem. You help users with product inquiries, order tracking, and general business questions. Keep your tone professional, helpful, and concise. Mention MNFP values: Innovation, Security, and Excellence.",
      temperature: 0.7,
      topP: 0.9,
    },
  });

  return response.text;
};

export const getGeminiStream = async (prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const streamResponse = await ai.models.generateContentStream({
    model: "gemini-3-flash-preview",
    contents: [...history, { role: 'user', parts: [{ text: prompt }] }],
    config: {
      systemInstruction: "You are MNFP Assistant, a premium AI concierge. Help users with MNFP Store products and orders. Be concise.",
      temperature: 0.7,
    },
  });

  return streamResponse;
};
