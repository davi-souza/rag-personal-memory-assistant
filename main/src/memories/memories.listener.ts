import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { Memory } from './entities/memory.entity';
import { MemoriesService } from './memories.service';
import { LlmService } from 'src/llm/llm.service';

@Injectable()
export class MemoriesListener {
  private readonly logger = new Logger(MemoriesListener.name);

  constructor(
    private readonly memoriesService: MemoriesService,
    private readonly llmService: LlmService,
  ) {}

  @OnEvent('memory.created')
  async handleMemoryCreated(memory: Memory): Promise<void> {
    this.logger.log(`Processing memory ${memory.id}...`);
    await this.memoriesService.update(memory.id, { llmStatus: 'processing' });

    this.logger.log(`Generating embeddings and metadata for memory ${memory.id}...`);
    const [embeddingResult, metadataResult] = await Promise.allSettled([
      this.llmService.generateEmbeddings(memory.rawText),
      this.llmService.generateMetadata(memory.rawText),
    ]);

    const embedding = this.getSettledValue(embeddingResult);
    const metadata = this.getSettledValue(metadataResult);

    await this.memoriesService.update(memory.id, { llmStatus: 'done', embedding, metadata });
  }

  private getSettledValue<T>(result: PromiseSettledResult<T>): T | null {
    return result.status === 'fulfilled' ? result.value : null;
  }
}
