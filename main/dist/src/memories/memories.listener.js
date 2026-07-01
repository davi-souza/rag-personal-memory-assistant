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
var MemoriesListener_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemoriesListener = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const memory_entity_1 = require("./entities/memory.entity");
const memories_service_1 = require("./memories.service");
const llm_service_1 = require("../llm/llm.service");
let MemoriesListener = MemoriesListener_1 = class MemoriesListener {
    memoriesService;
    llmService;
    logger = new common_1.Logger(MemoriesListener_1.name);
    constructor(memoriesService, llmService) {
        this.memoriesService = memoriesService;
        this.llmService = llmService;
    }
    async handleMemoryCreated(memory) {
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
    getSettledValue(result) {
        return result.status === 'fulfilled' ? result.value : null;
    }
};
exports.MemoriesListener = MemoriesListener;
__decorate([
    (0, event_emitter_1.OnEvent)('memory.created'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [memory_entity_1.Memory]),
    __metadata("design:returntype", Promise)
], MemoriesListener.prototype, "handleMemoryCreated", null);
exports.MemoriesListener = MemoriesListener = MemoriesListener_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [memories_service_1.MemoriesService,
        llm_service_1.LlmService])
], MemoriesListener);
//# sourceMappingURL=memories.listener.js.map