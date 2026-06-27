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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Memory = void 0;
const typeorm_1 = require("typeorm");
let Memory = class Memory {
    id;
    rawText;
    embedding;
    metadata;
    createdAt;
    updatedAt;
    llmStatus;
};
exports.Memory = Memory;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Memory.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'raw_text' }),
    __metadata("design:type", String)
], Memory.prototype, "rawText", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'vector', length: 768, nullable: true }),
    __metadata("design:type", Object)
], Memory.prototype, "embedding", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], Memory.prototype, "metadata", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], Memory.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'updated_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], Memory.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'llm_status', default: 'pending' }),
    __metadata("design:type", String)
], Memory.prototype, "llmStatus", void 0);
exports.Memory = Memory = __decorate([
    (0, typeorm_1.Entity)('memories')
], Memory);
//# sourceMappingURL=memory.entity.js.map