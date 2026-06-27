import { MemoriesService } from './memories.service';
import { CreateMemoryDto } from './dto/create-memory.dto';
import { UpdateMemoryDto } from './dto/update-memory.dto';
export declare class MemoriesController {
    private readonly memoriesService;
    constructor(memoriesService: MemoriesService);
    create(createMemoryDto: CreateMemoryDto): string;
    findAll(): string;
    findOne(id: string): string;
    update(id: string, updateMemoryDto: UpdateMemoryDto): string;
    remove(id: string): string;
}
