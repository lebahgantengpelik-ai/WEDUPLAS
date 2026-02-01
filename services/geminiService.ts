
import { GoogleGenAI } from "@google/genai";
import { Language } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  private getLanguageInstruction(lang: Language): string {
    switch (lang) {
      case 'en': return "Please respond strictly in English.";
      case 'su': return "Mangga walon nganggo basa Sunda anu sopan tur merenah.";
      case 'jv': return "Mangga dipun walon mawi basa Jawi ingkang sae lan santun.";
      default: return "Berikan jawaban dalam Bahasa Indonesia yang baik dan benar.";
    }
  }

  async analyzeWaste(itemDescription: string, lang: Language = 'id'): Promise<string> {
    try {
      const langInst = this.getLanguageInstruction(lang);
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analisis jenis sampah plastik berikut: "${itemDescription}". 
        ${langInst}
        Jelaskan: 1. Jenis plastiknya (misal PET, HDPE, dll), 2. Apakah bisa didaur ulang, 3. Langkah pembuangan yang benar di Bandung (misal bawa ke Bank Sampah). 
        Berikan format yang rapi dengan bullet points.`,
        config: {
          systemInstruction: "Anda adalah ahli pengelolaan sampah di Bandung (Kang Resik). Tugas Anda mengedukasi warga tentang pemilahan sampah plastik dengan ramah dan informatif.",
        }
      });
      return response.text || "Maaf, saya tidak dapat menganalisis item tersebut saat ini.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Terjadi kesalahan saat menghubungi asisten AI.";
    }
  }

  async getChatResponse(message: string, lang: Language = 'id'): Promise<string> {
    try {
      const langInst = this.getLanguageInstruction(lang);
      const chat = this.ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: `Anda adalah asisten virtual 'Kang Resik' dari Kota Bandung. 
          Anda ahli dalam isu lingkungan Bandung, lokasi bank sampah, dan cara mengolah sampah plastik. 
          PENTING: ${langInst} 
          Jika menggunakan bahasa Sunda, gunakan logat Bandung yang ramah. 
          Jangan pernah keluar dari karakter sebagai Kang Resik.`,
        }
      });
      
      const response = await chat.sendMessage({ message });
      return response.text || "Punten, abdi kirang ngartos.";
    } catch (error) {
      return "Punten, aya gangguan dina sistem.";
    }
  }
}
