
import { GoogleGenAI, Type } from "@google/genai";
import { Question } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateDPP = async (subject: string, chapter: string, setNumber: number): Promise<Question[]> => {
  const prompt = `
    Generate a Daily Practice Paper (DPP) for Class 12 CBSE board exam.
    Subject: ${subject}
    Chapter: ${chapter}
    Set Number: ${setNumber}
    
    Requirements:
    1. Provide 50 unique Multiple Choice Questions (MCQs).
    2. Include complex numericals if applicable to the subject (Physics, Chemistry, CS).
    3. Ensure questions are highly probable for the CBSE Board Exams.
    4. NO repetition from previous sets.
    5. Each question must have exactly 4 options.
    6. For each question, provide a short explanation for the correct answer.
    7. Scramble the positions of the correct answers randomly.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              text: { type: Type.STRING },
              options: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "Array of 4 options"
              },
              correctAnswer: { type: Type.STRING },
              explanation: { type: Type.STRING }
            },
            required: ["id", "text", "options", "correctAnswer", "explanation"]
          }
        },
        thinkingConfig: { thinkingBudget: 2000 }
      }
    });

    const questions = JSON.parse(response.text || '[]');
    return questions.slice(0, 50); // Ensure exactly 50
  } catch (error) {
    console.error("Error generating DPP:", error);
    throw error;
  }
};

export const generateRelaxationGame = async (): Promise<any> => {
  const prompt = "Generate 5 simple logical riddles or brain teasers for a student to solve in 30 seconds each to refresh their mind. Output in JSON format.";
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              riddle: { type: Type.STRING },
              answer: { type: Type.STRING }
            }
          }
        }
      }
    });
    return JSON.parse(response.text || '[]');
  } catch (error) {
    return [{ riddle: "What goes up but never comes down?", answer: "Age" }];
  }
};
