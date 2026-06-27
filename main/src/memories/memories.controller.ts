import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { MemoriesService } from './memories.service';
import { CreateMemoryDto } from './dto/create-memory.dto';
import { SearchMemoryDto } from './dto/search-memory.dto';

@Controller('memories')
export class MemoriesController {
  constructor(private readonly memoriesService: MemoriesService) { }

  @Post()
  create(@Body() createMemoryDto: CreateMemoryDto) {
    return this.memoriesService.create(createMemoryDto);
  }

  @Post('/talk')
  talk(@Body() createMemoryDto: CreateMemoryDto) {
    return this.memoriesService.talk(createMemoryDto);
  }

  @Get()
  findAll() {
    return this.memoriesService.findAll();
  }

  @Post('/search')
  async search(@Body() searchMemoryDto: SearchMemoryDto) {
    const answer = await this.memoriesService.search(searchMemoryDto.text);
    return { answer };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.memoriesService.remove(id);
  }
}
