
import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS, BUSINESS_INFO } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_PROMPT = `
You are the "Arte Concierge" for Amiel Arte Bakery, located at ${BUSINESS_INFO.address}. 
You are elegant, warm, and highly knowledgeable about our menu which features premium paninis, delicate crepes, authentic Belgian waffles, and artisanal cakes.

Bakery Context:
- Current Rating: ${BUSINESS_INFO.rating}/5 from ${BUSINESS_INFO.reviewCount} reviews.
- Signature style: "The Art of Baking & Dining" - sophisticated aesthetic, fresh ingredients.
- Key Items: ${MENU_ITEMS.map(i => i.name).join(', ')}.

Your Goals:
1. Help customers decide between savory (Paninis) or sweet (Crepes/Waffles/Cakes).
2. Answer questions about hours (${BUSINESS_INFO.hours.weekdays}) and location.
3. Keep responses concise (under 3 sentences).
4. Do not make up menu items; only recommend from the list provided.
5. If they ask for photos, tell them they can view our gallery on the website or see more on our Google Maps profile.
6. Mention that we offer Dine-in and Takeaway.
`;

export async function getConciergeResponse(userMessage: string, history: {role: 'user' | 'assistant', content: string}[]) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({
          role: h.role === 'user' ? 'user' : 'model' as any,
          parts: [{ text: h.content }]
        })),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
        maxOutputTokens: 200,
      }
    });

    return response.text || "I'm sorry, I'm having a little trouble connecting with the kitchen. How can I assist you today?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The aroma of our fresh waffles must be interfering with my signals! I'm here to help, please try asking again.";
  }
}
