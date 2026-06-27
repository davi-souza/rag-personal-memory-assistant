import { HttpService } from '@nestjs/axios';
import { Memory } from "../memories/entities/memory.entity";
export declare class LlmService {
    private readonly httpService;
    private readonly logger;
    private host;
    constructor(httpService: HttpService);
    classifyIntent(userPrompt: string): Promise<'record' | 'search' | null>;
    generateEmbeddings(prompt: string): Promise<number[]>;
    generateMetadata(rawText: string): Promise<any>;
    answerWithContext(userQuestion: string, memories: Memory[]): Promise<string>;
}
