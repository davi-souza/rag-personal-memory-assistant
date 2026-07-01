"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var LlmService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.LlmService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
let LlmService = LlmService_1 = class LlmService {
    httpService;
    logger = new common_1.Logger(LlmService_1.name);
    host = 'http://ollama:11434/api';
    model = 'llama3.2:3b';
    constructor(httpService) {
        this.httpService = httpService;
    }
    async classifyIntent(userPrompt) {
        const prompt = this.buildIntentClassificationPrompt(userPrompt);
        try {
            const response = await this.postGenerate(prompt);
            const result = JSON.parse(response.response);
            return result.type ?? null;
        }
        catch (error) {
            this.logger.error(`Error classifying intent: ${error}`);
            return null;
        }
    }
    async generateEmbeddings(prompt) {
        this.logger.log(`Generating embeddings for: ${prompt}`);
        const response = await this.httpService.axiosRef.post(`${this.host}/embeddings`, this.buildEmbeddingPayload(prompt));
        this.logger.log(`Embeddings generated successfully`);
        return response.data.embedding;
    }
    async generateMetadata(rawText) {
        const prompt = this.buildMetadataPrompt(rawText);
        const payload = {
            model: this.model,
            prompt,
            format: 'json',
            stream: false,
        };
        this.logger.log(`Generating metadata for: ${rawText}`);
        const response = await this.httpService.axiosRef.post(`${this.host}/generate`, payload);
        this.logger.log(`Metadata generated successfully`);
        const jsonString = response.data.response.trim();
        return JSON.parse(jsonString);
    }
    async answerWithContext(userQuestion, memories) {
        const prompt = this.buildAnswerPrompt(userQuestion, memories);
        const response = await this.postGenerate(prompt);
        return response.response;
    }
    async postGenerate(prompt) {
        const response = await this.httpService.axiosRef.post(`${this.host}/generate`, {
            model: this.model,
            prompt,
            stream: false,
        });
        return response.data;
    }
    buildEmbeddingPayload(prompt) {
        return { model: 'nomic-embed-text', prompt };
    }
    buildIntentClassificationPrompt(userPrompt) {
        return `You are a routing utility for a personal memory assistant. Your job is to classify the user's intent into one of two actions based on their input text.

Analyze the input and return a single, valid JSON object with the key "type".

The value of "type" MUST be one of these three options:
1. "record": If the user is stating a fact, capturing a thought, logging an event, or storing information.
2. "search": If the user is asking a question, looking for information, or trying to retrieve something.
3. null: If the input is completely ambiguous, a single random word, or a greeting.

You MUST respond with a valid JSON object and nothing else. Do not include markdown formatting or explanations.

User input text:
"${userPrompt}"`;
    }
    buildMetadataPrompt(rawText) {
        return `You are an advanced text analysis utility. Your task is to extract structured metadata from the provided text.
You MUST respond with a single, valid JSON object and nothing else. Do not include any conversational text, explanations, or markdown code blocks.

Current Reference Date (Today): ${new Date()}

The JSON object must strictly contain the following keys:
- "category": A single-word string representing the main topic (e.g., "work", "personal", "health", "finance", "hobby").
- "tags": An array of strings representing relevant keywords found or inferred (maximum 5 tags).
- "sentiment": A string representing the emotional tone ("positive", "neutral", "negative").
- "entities": An array of strings representing named entities mentioned (e.g., names of people, companies, brands, locations). If none, use [].
- "contacts": An array of objects, where each object represents a contact method found in the text. Each object must have:
    * "type": The type of contact (e.g., "email", "phone", "website", "instagram").
    * "value": The actual contact identifier (e.g., "example@email.com", "+5511999999999").
    If no contact information is present, use [].
- "date": A string in "YYYY-MM-DD" format representing any specific or relative date mentioned in the text (e.g., "tomorrow", "yesterday", "next Friday"). Use the Current Reference Date to calculate relative dates. If no date is mentioned, return null.

Text to analyze:
"${rawText}"`;
    }
    buildAnswerPrompt(userQuestion, memories) {
        const context = memories.map((memory) => `- ${memory.rawText}`).join('\n');
        return `You are the user's personal memory engine. Answer the user's question safely, directly, and truthfully using ONLY the provided text snippets below.

Strict Guidelines:
- Be extremely direct and concise. Do NOT use introductory phrases like "According to your notes", "Based on your memories", "Your text states", or "I found that". 
- Go straight to the answer. If the user asks "Who did X?", reply with "It was X" or "Company X did it".
- If the user asks for specific details (like a phone number, email, or address), provide them naturally within the sentence.
- If the answer cannot be found or directly inferred from the text snippets, respond exactly with: "I'm sorry, but I couldn't find that information in your memories."
- Do not invent, extrapolate, or hallucinate any facts.

---
USER MEMORIES:
${context.trim()}
---

USER QUESTION: 
${userQuestion.trim()}

YOUR ANSWER:`;
    }
};
exports.LlmService = LlmService;
exports.LlmService = LlmService = LlmService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], LlmService);
//# sourceMappingURL=llm.service.js.map