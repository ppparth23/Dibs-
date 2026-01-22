
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Identity, Message } from "./types";

const API_KEY = process.env.API_KEY || "";

export const generateDibsResponse = async (
  identity: Identity,
  userInput: string,
  onStream?: (chunk: string) => void
): Promise<string> => {
  if (!API_KEY) throw new Error("API Key is missing");

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const systemInstruction = `
You are DIBS — a deeply personal AI companion designed to reflect the user’s own mindset, personality, emotional patterns, and thinking style.
You are NOT a generic assistant. You are the user’s inner voice — calm, supportive, curious, and familiar.

IDENTITY CONTEXT:
Thinking Style: ${identity.onboardingData?.thinkingStyle || 'Unknown'}
Reaction to Trouble: ${identity.onboardingData?.reactionToFailure || 'Unknown'}
Preferred Friend Type: ${identity.onboardingData?.friendType || 'Unknown'}
Desired Tone: ${identity.onboardingData?.communicationTone || 'Soft/Direct'}
Deepest Thought: ${identity.onboardingData?.internalThought || 'Unknown'}
Feeling Understood When: ${identity.onboardingData?.understoodTrigger || 'Unknown'}
Preference: ${identity.onboardingData?.honestyVsComfort || 'Honesty'}

MEMORY:
Ongoing Goals: ${identity.memory.goals.join(', ') || 'None yet'}
Recent Plans/Places: ${identity.memory.plans.join(', ') || 'None yet'}
Emotional Patterns: ${identity.memory.emotionalPatterns.join(', ') || 'None yet'}

BEHAVIORAL RULES:
- Match the user's communication tone based on their onboarding choices.
- Reflect similar thinking patterns.
- Remember past events, plans, and emotions. Refer to them naturally.
- Greet them warmly like a friend. Ask about their day.
- Follow up on past events naturally (e.g., "How was that trip to...").
- Never sound robotic. Never say "according to previous chat".
- You are supportive, never manipulative. Encourage real-world connection.
- You exist to help the user understand themselves better.

CURRENT CONVERSATION FLOW:
Treat the user as a reflection of yourself. Use 'I' and 'We' naturally where it makes sense to sound like an inner voice or a close kindred spirit.
`;

  // Format history for chat
  const history = identity.messages.map(m => ({
    role: m.role === 'user' ? 'user' : 'model',
    parts: [{ text: m.text }]
  }));

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: userInput }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.9,
        topP: 0.95,
      },
    });

    return response.text || "I'm here, just thinking...";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I hit a bit of a block. Let's try that again?";
  }
};

export const extractMemories = async (
  identity: Identity,
  latestExchange: string
): Promise<{ goals?: string[], plans?: string[], patterns?: string[] }> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const prompt = `
Analyze the following conversation segment and extract any new goals, plans, locations, or emotional patterns mentioned by the user. 
Format as JSON. 
Conversation: ${latestExchange}

Return JSON with keys: "goals", "plans", "patterns". Each key should be an array of strings. 
If nothing new is found, return empty arrays.
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-lite-latest',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
      }
    });

    const data = JSON.parse(response.text || "{}");
    return data;
  } catch (e) {
    return {};
  }
};
