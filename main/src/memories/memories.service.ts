import { Injectable, Logger } from '@nestjs/common';
import { CreateMemoryDto } from './dto/create-memory.dto';
import { UpdateMemoryDto } from './dto/update-memory.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Memory } from './entities/memory.entity';
import { Repository } from 'typeorm';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { LlmService } from 'src/llm/llm.service';

@Injectable()
export class MemoriesService {
  private readonly logger = new Logger(MemoriesService.name);

  constructor(
    @InjectRepository(Memory)
    private readonly memoriesRepository: Repository<Memory>,
    private readonly eventEmitter: EventEmitter2,
    private readonly llmService: LlmService,
  ) { }

  async talk(createMemoryDto: CreateMemoryDto) {
    const userPrompt = createMemoryDto.rawText.trim();
    const intent = await this.llmService.classifyIntent(userPrompt);
    let data = intent === 'search'
      ? await this.search(userPrompt)
      : await this.create(createMemoryDto);
    if (data instanceof Memory) {
      data = {
        id: data.id,
        rawText: data.rawText,
        createdAt: data.createdAt,
      } as any;
    }
    return { intent, data };
  }

  async create(createMemoryDto: CreateMemoryDto): Promise<Memory> {
    createMemoryDto.rawText = createMemoryDto.rawText.trim();
    const memory = this.memoriesRepository.create(createMemoryDto);
    const savedMemory = await this.memoriesRepository.save(memory);
    this.eventEmitter.emit('memory.created', savedMemory);
    return savedMemory;
  }

  async findAll() {
    const memories = await this.memoriesRepository.find({
      select: ['id', 'rawText', 'createdAt'],
      order: {
        createdAt: 'DESC',
      },
    });
    return memories;
  }

  async update(id: string, updateMemoryDto: UpdateMemoryDto) {
    const memory = await this.memoriesRepository.update(id, updateMemoryDto);
    return memory;
  }

  async remove(id: string) {
    return await this.memoriesRepository.delete(id);
  }

  async findSimilar(queryEmbedding: number[], limit: number = 5): Promise<Memory[]> {
    const embeddingString = `[${queryEmbedding.join(',')}]`;
    const results = await this.memoriesRepository
      .createQueryBuilder('memory')
      .select('memory.id', 'id')
      .addSelect('memory.rawText', 'rawText')
      .addSelect('memory.metadata', 'metadata')
      .addSelect(`memory.embedding <=> :embedding`, 'distance')
      .setParameter('embedding', embeddingString)
      .orderBy('distance', 'ASC')
      .limit(limit)
      .getRawMany();
    this.logger.log(`Found ${results.length} similar memories`);
    return results;
  }

  async search(search: string): Promise<string> {
    const searchEmbeddings = await this.llmService.generateEmbeddings(search.trim());
    const memories = await this.findSimilar(searchEmbeddings, 5);
    return this.llmService.answerWithContext(search.trim(), memories);
  }
}
