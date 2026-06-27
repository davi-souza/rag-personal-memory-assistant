import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MemoriesService } from './memories.service';
import { MemoriesController } from './memories.controller';
import { Memory } from './entities/memory.entity';
import { MemoriesListener } from './memories.listener';
import { LlmModule } from 'src/llm/llm.module';

@Module({
  imports: [TypeOrmModule.forFeature([Memory]), LlmModule],
  controllers: [MemoriesController],
  providers: [MemoriesService, MemoriesListener],
})
export class MemoriesModule { }
