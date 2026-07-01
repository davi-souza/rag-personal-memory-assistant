import { HttpService } from '@nestjs/axios';
import type { Memory } from "../memories/entities/memory.entity";
type IntentClassification = 'record' | 'search' | null;
type MetadataResponse = {
    category: string;
    tags: string[];
    sentiment: string;
    entities: string[];
    contacts: Array<{
        type: string;
        value: string;
    }>;
    date: string | null;
};
export declare class LlmService {
    private readonly httpService;
    private readonly logger;
    private readonly host;
    private readonly model;
    constructor(httpService: HttpService);
    classifyIntent(userPrompt: string): Promise<IntentClassification>;
    generateEmbeddings(prompt: string): Promise<number[]>;
    generateMetadata(rawText: string): Promise<MetadataResponse>;
    answerWithContext(userQuestion: string, memories: Memory[]): Promise<string>;
    private postGenerate;
    private buildEmbeddingPayload;
    private buildIntentClassificationPrompt;
    private buildMetadataPrompt;
    private buildAnswerPrompt;
}
export {};
