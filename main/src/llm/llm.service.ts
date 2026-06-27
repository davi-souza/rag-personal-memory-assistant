import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { Memory } from 'src/memories/entities/memory.entity';

@Injectable()
export class LlmService {
  private readonly logger = new Logger(LlmService.name);
  private host = 'http://ollama:11434/api';

  constructor(private readonly httpService: HttpService) { }

  async classifyIntent(userPrompt: string): Promise<'record' | 'search' | null> {
    const prompt = `You are a routing utility for a personal memory assistant. Your job is to classify the user's intent into one of two actions based on their input text.

Analyze the input and return a single, valid JSON object with the key "type".

The value of "type" MUST be one of these three options:
1. "record": If the user is stating a fact, capturing a thought, logging an event, or storing information.
2. "search": If the user is asking a question, looking for information, or trying to retrieve something.
3. null: If the input is completely ambiguous, a single random word, or a greeting.

You MUST respond with a valid JSON object and nothing else. Do not include markdown formatting or explanations.

User input text:
"${userPrompt}"`;

    try {
      const response = await this.httpService.axiosRef.post<{ response: string }>(
        this.host + '/generate',
        {
          model: 'llama3.2:3b',
          prompt: prompt,
          stream: false,
        }
      );

      const result = JSON.parse(response.data.response);
      return result.type;
    } catch (error) {
      this.logger.error(`Error classifying intent: ${error}`);
      return null;
    }
  }

  async generateEmbeddings(prompt: string) {
    const payload = { model: 'nomic-embed-text', prompt };
    this.logger.log(`Generating embeddings for: ${prompt}`);
    const response = await this.httpService.axiosRef.post<{ embedding: number[] }>(this.host + '/embeddings', payload);
    this.logger.log(`Embeddings generated successfully`);
    return response.data.embedding;
  }

  async generateMetadata(rawText: string) {
    const prompt = `You are an advanced text analysis utility. Your task is to extract structured metadata from the provided text.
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
"${rawText}"`
    const payload = {
      model: 'llama3.2:3b',
      prompt: prompt,
      format: 'json',
      stream: false,
    };
    this.logger.log(`Generating metadata for: ${rawText}`);
    const response = await this.httpService.axiosRef.post<{ response: string }>(this.host + '/generate', payload);
    this.logger.log(`Metadata generated successfully`);
    const jsonString = response.data.response.trim();
    return JSON.parse(jsonString);
  }

  async answerWithContext(userQuestion: string, memories: Memory[]): Promise<string> {
    const context = memories.map(m => `- ${m.rawText}`).join('\n');

    const prompt = `You are the user's personal memory engine. Answer the user's question safely, directly, and truthfully using ONLY the provided text snippets below.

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

    const response = await this.httpService.axiosRef.post<{ response: string }>(
      this.host + '/generate',
      {
        model: 'llama3.2:3b',
        prompt: prompt,
        stream: false,
      }
    );

    return response.data.response;
  }
}
