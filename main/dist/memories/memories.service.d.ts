import { CreateMemoryDto } from './dto/create-memory.dto';
import { UpdateMemoryDto } from './dto/update-memory.dto';
export declare class MemoriesService {
    create(createMemoryDto: CreateMemoryDto): string;
    findAll(): string;
    findOne(id: number): string;
    update(id: number, updateMemoryDto: UpdateMemoryDto): string;
    remove(id: number): string;
}
