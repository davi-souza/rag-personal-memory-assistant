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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemoriesController = void 0;
const common_1 = require("@nestjs/common");
const memories_service_1 = require("./memories.service");
const create_memory_dto_1 = require("./dto/create-memory.dto");
const search_memory_dto_1 = require("./dto/search-memory.dto");
let MemoriesController = class MemoriesController {
    memoriesService;
    constructor(memoriesService) {
        this.memoriesService = memoriesService;
    }
    create(createMemoryDto) {
        return this.memoriesService.create(createMemoryDto);
    }
    talk(createMemoryDto) {
        return this.memoriesService.talk(createMemoryDto);
    }
    findAll() {
        return this.memoriesService.findAll();
    }
    async search(searchMemoryDto) {
        const answer = await this.memoriesService.search(searchMemoryDto.text);
        return { answer };
    }
    async remove(id) {
        await this.memoriesService.remove(id);
    }
};
exports.MemoriesController = MemoriesController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_memory_dto_1.CreateMemoryDto]),
    __metadata("design:returntype", void 0)
], MemoriesController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('/talk'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_memory_dto_1.CreateMemoryDto]),
    __metadata("design:returntype", void 0)
], MemoriesController.prototype, "talk", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MemoriesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)('/search'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [search_memory_dto_1.SearchMemoryDto]),
    __metadata("design:returntype", Promise)
], MemoriesController.prototype, "search", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MemoriesController.prototype, "remove", null);
exports.MemoriesController = MemoriesController = __decorate([
    (0, common_1.Controller)('memories'),
    __metadata("design:paramtypes", [memories_service_1.MemoriesService])
], MemoriesController);
//# sourceMappingURL=memories.controller.js.map