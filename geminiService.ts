
import { GoogleGenAI, Type } from "@google/genai";
import { MessageResponse } from "../types";

/**
 * Generates a poetic and high-quality Rose Day message using Gemini.
 * Uses gemini-3-pro-preview for complex creative reasoning tasks.
 */
export const generateRoseDayMessage = async (name: string): Promise<MessageResponse> => {
  // Create a new instance right before the call as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Generate a comprehensive, colorful, and deeply romantic Rose Day submission for my girlfriend named ${name}. 
  The response must be in JSON format. 
  It must be a "long-form" message with multiple categories:
  1. "header": A catchy, beautiful title for the page.
  2. "mainMessage": A long, detailed, and heartfelt letter (at least 3 paragraphs) in English about how much she means to me and why this Rose Day is special.
  3. "reasons": An array of at least 4 specific romantic reasons why she is like a rose in my life (e.g., her scent, her beauty, her strength, her colors).
  4. "promise": A sincere romantic promise for the future together.
  5. "shayari": A short 2-4 line romantic poem in Roman Urdu/Hindi.
  
  Make the tone extremely loving, respectful, and special. The English should be poetic and high-quality.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            header: { type: Type.STRING },
            mainMessage: { type: Type.STRING },
            reasons: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            promise: { type: Type.STRING },
            shayari: { type: Type.STRING },
          },
          required: ["header", "mainMessage", "reasons", "promise", "shayari"],
        },
      },
    });

    // Access .text property directly (not a method)
    const jsonStr = response.text?.trim() || "{}";
    const result = JSON.parse(jsonStr) as MessageResponse;
    return result;
  } catch (error) {
    console.error("Gemini Error:", error);
    // Fallback response for resilience
    return {
      header: "To the Most Beautiful Flower in My Garden",
      mainMessage: `Happy Rose Day, my love! You are the most exquisite presence in my life, blooming with a grace that leaves me breathless every single day. Just as a rose captures the essence of beauty and love, you capture every corner of my heart with your kindness and radiant spirit. I count myself the luckiest person to walk this path of life beside you, watching our love bloom into something more beautiful than any garden in the world.\n\nToday isn't just about a flower; it's about celebrating the thorns we've overcome together and the petals of joy we share.`,
      reasons: [
        "Your presence adds a fragrance of peace to my chaotic world.",
        "Like a rose, you stand strong against the winds of life.",
        "The way you bloom with kindness inspires everyone around you.",
        "Your love is the most vibrant color in my life's canvas."
      ],
      promise: "I promise to nurture our love like the rarest rose, protecting you from every storm and celebrating your bloom every single day.",
      shayari: "Phoolon ki hasi hai tumhari baaton mein,\nKhuda kare har khushi ho tumhari raahon mein."
    };
  }
};
