
import { GoogleGenAI, Type } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async summarizeArticle(title: string, content: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Please provide a concise, engaging summary for this tech article titled "${title}". Use bullet points for key takeaways. Content: ${content.substring(0, 5000)}`,
        config: {
          systemInstruction: "You are a senior tech lead who summarizes complex articles for busy developers. Keep it professional and insightful.",
          temperature: 0.7,
        }
      });
      return response.text || "Summary unavailable.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Unable to generate summary at this time.";
    }
  }

  async generateDiscussionPoints(title: string): Promise<string[]> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Generate 3 thought-provoking questions to spark a discussion on the article: "${title}". Return as a simple list of strings.`,
        config: {
          systemInstruction: "You are a moderator for a tech community.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        }
      });
      const jsonStr = response.text || "[]";
      return JSON.parse(jsonStr.trim());
    } catch (error) {
      return ["What are your thoughts on this technology?", "How do you see this evolving?", "Have you used this in your projects?"];
    }
  }

  async askAboutArticle(title: string, content: string, question: string, history: {role: string, text: string}[]): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          { role: 'user', parts: [{ text: `Here is an article titled "${title}":\n\n${content}\n\nBased on this article and your technical knowledge (use Google Search for latest tech facts), answer the user's questions.` }] },
          ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
          { role: 'user', parts: [{ text: question }] }
        ],
        config: {
          systemInstruction: "You are an AI technical consultant. Answer based on the provided article, but supplement with current web information if the user asks for more context or latest news about a technology.",
          tools: [{ googleSearch: {} }]
        }
      });
      
      let finalResponse = response.text || "I'm not sure about that based on the article.";
      
      // Extract grounding sources if available
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (chunks && chunks.length > 0) {
        const links = chunks
          .filter(c => c.web?.uri)
          .map(c => `[${c.web.title || 'Source'}](${c.web.uri})`)
          .join(', ');
        if (links) {
          finalResponse += `\n\n**Sources:** ${links}`;
        }
      }

      return finalResponse;
    } catch (error) {
      return "Sorry, I ran into an error processing your question.";
    }
  }
}

export const gemini = new GeminiService();
