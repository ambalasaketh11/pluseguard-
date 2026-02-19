
import { GoogleGenAI, Type } from "@google/genai";
import { HealthData, PredictionResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeHealthData = async (data: HealthData): Promise<PredictionResult> => {
  const prompt = `Analyze the following health profile for blood pressure risk:
    Age: ${data.age}
    Weight: ${data.weight}kg
    Blood Pressure: ${data.systolic}/${data.diastolic} mmHg
    Smoker: ${data.isSmoker ? 'Yes' : 'No'}
    Alcohol: ${data.alcoholConsumption}
    Physical Activity: ${data.physicalActivity}
    
    Provide a detailed cardiovascular risk assessment. Include a risk score from 0-100, a category (Low, Moderate, High, Critical), 
    a thorough analysis of their specific situation, 3-5 key precautions, and 3-5 lifestyle recommendations.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          riskScore: { type: Type.NUMBER },
          riskCategory: { type: Type.STRING },
          analysis: { type: Type.STRING },
          precautions: { 
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          recommendations: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["riskScore", "riskCategory", "analysis", "precautions", "recommendations"]
      }
    }
  });

  return JSON.parse(response.text);
};

export const getAiAssistantResponse = async (history: {role: string, parts: {text: string}[]}[], message: string) => {
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "You are PulseGuard Assistant, a professional medical AI specialized in blood pressure and heart health. Provide helpful, empathetic, and evidence-based advice. Always include a disclaimer that you are an AI and not a doctor.",
    }
  });

  const response = await chat.sendMessage({ message });
  return response.text;
};
