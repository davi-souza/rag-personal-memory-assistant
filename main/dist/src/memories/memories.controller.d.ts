import { MemoriesService } from './memories.service';
import { CreateMemoryDto } from './dto/create-memory.dto';
import { SearchMemoryDto } from './dto/search-memory.dto';
export declare class MemoriesController {
    private readonly memoriesService;
    constructor(memoriesService: MemoriesService);
    create(createMemoryDto: CreateMemoryDto): Promise<import("./entities/memory.entity").Memory>;
    talk(createMemoryDto: CreateMemoryDto): Promise<{
        intent: "record" | "search" | null;
        data: string | import("./entities/memory.entity").Memory;
    }>;
    findAll(): Promise<import("./entities/memory.entity").Memory[]>;
    search(searchMemoryDto: SearchMemoryDto): Promise<{
        answer: string;
    }>;
    remove(id: string): Promise<void>;
}
