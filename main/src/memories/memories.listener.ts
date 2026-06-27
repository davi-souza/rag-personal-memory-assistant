import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { Memory } from './entities/memory.entity';
import { MemoriesService } from './memories.service';
import { LlmService } from 'src/llm/llm.service';

@Injectable()
export class MemoriesListener {
  private readonly logger = new Logger(MemoriesListener.name);
  constructor(private readonly memoriesService: MemoriesService, private readonly llmService: LlmService) { }

  @OnEvent('memory.created')
  async handleMemoryCreated(memory: Memory) {
    this.logger.log(`Processing memory ${memory.id}...`);
    await this.memoriesService.update(memory.id, { llmStatus: 'processing' });
    this.logger.log(`Generating embeddings and metadata for memory ${memory.id}...`);
    const rawText = memory.rawText;
    const responses = await Promise.allSettled([
      this.llmService.generateEmbeddings(rawText),
      this.llmService.generateMetadata(rawText),
    ]);
    const embedding = responses[0].status === 'fulfilled' ? responses[0].value : null;
    const metadata = responses[1].status === 'fulfilled' ? responses[1].value : null;
    await this.memoriesService.update(memory.id, { llmStatus: 'done', embedding, metadata });
  }
}