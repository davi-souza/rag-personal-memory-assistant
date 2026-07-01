import { Injectable, Logger } from '@nestjs/common';
import { CreateMemoryDto } from './dto/create-memory.dto';
import { UpdateMemoryDto } from './dto/update-memory.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Memory } from './entities/memory.entity';
import { Repository } from 'typeorm';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { LlmService } from 'src/llm/llm.service';

type MemoryPreview = Pick<Memory, 'id' | 'rawText' | 'createdAt'>;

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
    const userPrompt = this.normalizeRawText(createMemoryDto.rawText);
    const intent = await this.llmService.classifyIntent(userPrompt);

    if (intent === 'search') {
      return { intent, data: await this.search(userPrompt) };
    }

    const memory = await this.create(createMemoryDto);
    return { intent, data: this.toMemoryPreview(memory) };
  }

  async create(createMemoryDto: CreateMemoryDto): Promise<Memory> {
    const memory = this.memoriesRepository.create({
      ...createMemoryDto,
      rawText: this.normalizeRawText(createMemoryDto.rawText),
    });
    const savedMemory = await this.memoriesRepository.save(memory);
    this.eventEmitter.emit('memory.created', savedMemory);
    return savedMemory;
  }

  async findAll() {
    return this.memoriesRepository.find({
      select: ['id', 'rawText', 'createdAt'],
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async update(id: string, updateMemoryDto: UpdateMemoryDto) {
    return this.memoriesRepository.update(id, updateMemoryDto);
  }

  async remove(id: string) {
    return this.memoriesRepository.delete(id);
  }

  async findSimilar(queryEmbedding: number[], limit: number = 5): Promise<Memory[]> {
    const embeddingString = this.formatEmbedding(queryEmbedding);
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
    const normalizedSearch = this.normalizeRawText(search);
    const searchEmbeddings = await this.llmService.generateEmbeddings(normalizedSearch);
    const memories = await this.findSimilar(searchEmbeddings);
    return this.llmService.answerWithContext(normalizedSearch, memories);
  }

  private normalizeRawText(rawText: string): string {
    return rawText.trim();
  }

  private toMemoryPreview(memory: Memory): MemoryPreview {
    return {
      id: memory.id,
      rawText: memory.rawText,
      createdAt: memory.createdAt,
    };
  }

  private formatEmbedding(queryEmbedding: number[]): string {
    return `[${queryEmbedding.join(',')}]`;
  }
}
