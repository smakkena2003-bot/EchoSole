import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

let chatSession: Chat | null = null;

const SYSTEM_INSTRUCTION = `
You are the advanced AI assistant for "EchoSoles", a premium smart shoe brand.
Your tone is futuristic, helpful, and professional.

Key Product Knowledge:
- EchoSoles shoes have GPS, Fall Detection, SOS alert, and 48hr battery.
- Models: 
  1. EchoSole Explorer Kids (Durable, Geofencing).
  2. EchoSole ElderGuard Pro (Fall detection, Health monitoring).
  3. EchoSole UrbanX (Fitness, Style, Posture analysis).
- We are an Indian brand expanding globally.
- We have a mobile app "SmartStep".

Your goal is to answer user questions about features, pricing context (premium), and the app. 
If asked about pricing, say prices start at ₹4,999 / $60 USD.
Keep answers concise (under 100 words) unless asked for details.
`;

export const initChat = (): Chat => {
  if (chatSession) return chatSession;

  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.warn("API Key not found for Gemini");
      // Return a dummy object to prevent crash if no key, but ideally this shouldn't happen in prod
      throw new Error("API Key missing");
    }

    const ai = new GoogleGenAI({ apiKey });
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
    return chatSession;
  } catch (error) {
    console.error("Failed to init chat", error);
    throw error;
  }
};

export const sendMessage = async (message: string): Promise<string> => {
  if (!chatSession) {
    initChat();
  }
  if (!chatSession) return "System Offline. Please check configuration.";

  try {
    const response: GenerateContentResponse = await chatSession.sendMessage({ message });
    return response.text || "I processed that, but have no voice module response.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I am experiencing network interference. Please try again.";
  }
};