"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var MemoriesService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemoriesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const memory_entity_1 = require("./entities/memory.entity");
const typeorm_2 = require("typeorm");
const event_emitter_1 = require("@nestjs/event-emitter");
const llm_service_1 = require("../llm/llm.service");
let MemoriesService = MemoriesService_1 = class MemoriesService {
    memoriesRepository;
    eventEmitter;
    llmService;
    logger = new common_1.Logger(MemoriesService_1.name);
    constructor(memoriesRepository, eventEmitter, llmService) {
        this.memoriesRepository = memoriesRepository;
        this.eventEmitter = eventEmitter;
        this.llmService = llmService;
    }
    async talk(createMemoryDto) {
        const userPrompt = this.normalizeRawText(createMemoryDto.rawText);
        const intent = await this.llmService.classifyIntent(userPrompt);
        if (intent === 'search') {
            return { intent, data: await this.search(userPrompt) };
        }
        const memory = await this.create(createMemoryDto);
        return { intent, data: this.toMemoryPreview(memory) };
    }
    async create(createMemoryDto) {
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
    async update(id, updateMemoryDto) {
        return this.memoriesRepository.update(id, updateMemoryDto);
    }
    async remove(id) {
        return this.memoriesRepository.delete(id);
    }
    async findSimilar(queryEmbedding, limit = 5) {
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
    async search(search) {
        const normalizedSearch = this.normalizeRawText(search);
        const searchEmbeddings = await this.llmService.generateEmbeddings(normalizedSearch);
        const memories = await this.findSimilar(searchEmbeddings);
        return this.llmService.answerWithContext(normalizedSearch, memories);
    }
    normalizeRawText(rawText) {
        return rawText.trim();
    }
    toMemoryPreview(memory) {
        return {
            id: memory.id,
            rawText: memory.rawText,
            createdAt: memory.createdAt,
        };
    }
    formatEmbedding(queryEmbedding) {
        return `[${queryEmbedding.join(',')}]`;
    }
};
exports.MemoriesService = MemoriesService;
exports.MemoriesService = MemoriesService = MemoriesService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(memory_entity_1.Memory)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        event_emitter_1.EventEmitter2,
        llm_service_1.LlmService])
], MemoriesService);
//# sourceMappingURL=memories.service.js.map