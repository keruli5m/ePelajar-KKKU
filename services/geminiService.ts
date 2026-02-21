
import { GoogleGenAI, Type } from "@google/genai";

// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const summarizeNote = async (content: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Summarize the following study notes in a concise, bulleted format. Focus on key concepts and definitions: \n\n ${content}`,
      config: {
        temperature: 0.7,
      }
    });
    // The GenerateContentResponse object features a text property (not a method)
    return response.text || "Failed to generate summary.";
  } catch (error) {
    console.error("Error summarizing note:", error);
    return "Error generating summary. Please check your connection.";
  }
};

export const generateFlashcards = async (topicOrContent: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate 5 high-quality study flashcards (Question and Answer) based on this content: \n\n ${topicOrContent}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              answer: { type: Type.STRING },
            },
            required: ["question", "answer"],
            propertyOrdering: ["question", "answer"],
          },
        },
      },
    });
    // The GenerateContentResponse object features a text property (not a method)
    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Error generating flashcards:", error);
    return [];
  }
};

export const chatWithTutor = async (history: { role: 'user' | 'model', text: string }[], message: string) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: "You are EduKenari AI, a highly intelligent and supportive academic tutor. Your goal is to help students understand complex concepts, solve problems, and provide study tips. Be encouraging, precise, and educational. Use a friendly tone suitable for Malaysian students.",
      },
    });

    // chat.sendMessage only accepts the message parameter
    const response = await chat.sendMessage({ message });
    // The GenerateContentResponse object features a text property (not a method)
    return response.text || "I'm sorry, I couldn't process that.";
  } catch (error) {
    console.error("Error in AI Tutor chat:", error);
    return "I'm having some trouble connecting right now. Please try again later.";
  }
};
