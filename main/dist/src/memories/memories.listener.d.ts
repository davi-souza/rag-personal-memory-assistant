import { Memory } from './entities/memory.entity';
import { MemoriesService } from './memories.service';
import { LlmService } from "../llm/llm.service";
export declare class MemoriesListener {
    private readonly memoriesService;
    private readonly llmService;
    private readonly logger;
    constructor(memoriesService: MemoriesService, llmService: LlmService);
    handleMemoryCreated(memory: Memory): Promise<void>;
    private getSettledValue;
}
