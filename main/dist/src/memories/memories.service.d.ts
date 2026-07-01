import { CreateMemoryDto } from './dto/create-memory.dto';
import { UpdateMemoryDto } from './dto/update-memory.dto';
import { Memory } from './entities/memory.entity';
import { Repository } from 'typeorm';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { LlmService } from "../llm/llm.service";
type MemoryPreview = Pick<Memory, 'id' | 'rawText' | 'createdAt'>;
export declare class MemoriesService {
    private readonly memoriesRepository;
    private readonly eventEmitter;
    private readonly llmService;
    private readonly logger;
    constructor(memoriesRepository: Repository<Memory>, eventEmitter: EventEmitter2, llmService: LlmService);
    talk(createMemoryDto: CreateMemoryDto): Promise<{
        intent: "search";
        data: string;
    } | {
        intent: "record" | null;
        data: MemoryPreview;
    }>;
    create(createMemoryDto: CreateMemoryDto): Promise<Memory>;
    findAll(): Promise<Memory[]>;
    update(id: string, updateMemoryDto: UpdateMemoryDto): Promise<import("typeorm").UpdateResult>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
    findSimilar(queryEmbedding: number[], limit?: number): Promise<Memory[]>;
    search(search: string): Promise<string>;
    private normalizeRawText;
    private toMemoryPreview;
    private formatEmbedding;
}
export {};
