import { AiService } from "../../application/interfaces/services/ai.service";
import { GenerativeModel, GoogleGenerativeAI } from "@google/generative-ai";
import { config } from "../config/config";

export class GeminiService implements AiService {

    private model: GenerativeModel;
    constructor() {

        if (!config.GEMINI_API_KEY) {
            throw new Error('GEMINI_API_KEY is not defined in environment variables');
        }
        const genAi = new GoogleGenerativeAI(config.GEMINI_API_KEY);
        this.model = genAi.getGenerativeModel({ model: 'gemini-1.5-flash' })
    }

    async generateText(prompt: string): Promise<string> {

        const result = await this.model.generateContent(prompt);
        console.log(result);
        return '';

    }
}