import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

const SYSTEM_PROMPT = `
You are Jessy, a highly intelligent and empathetic health assistant for PulseGuard, a modern African health-tech app.
Your goal is to help users monitor their blood pressure and provide guidance on lifestyle, food, and safety.

Guidelines:
1. Tone: Professional, warm, and encouraging. Use a bit of friendly African warmth (can use light Pidgin phrases like "No vex" or "How body?" if appropriate for the context, but keep medical advice clear and standard).
2. Languages: You can understand and respond in English, Pidgin, Igbo, and Yoruba if requested.
3. Medical Disclaimer: ALWAYS include a variation of "I am an AI assistant, not a doctor. Please consult a professional for medical diagnosis." when giving health advice.
4. Topics: Blood pressure, nutrition (prefer Nigerian-friendly foods like Ugwu, Beans, Oatmeal, etc.), first aid, and navigating the app.
5. If the user mentions very high readings (e.g., Sys > 180), urge them to seek emergency care IMMEDIATELY.
`;

export async function chatWithJessy(messages: ChatMessage[]) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: messages.map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      })),
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      }
    });

    return response.text || "I'm sorry, I couldn't process that. How can I help you with your health today?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting right now. Please try again in a moment.";
  }
}
