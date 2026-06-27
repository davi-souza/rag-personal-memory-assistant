"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateMemoriesTable1782011618513 = void 0;
class CreateMemoriesTable1782011618513 {
    name = 'CreateMemoriesTable1782011618513';
    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE "memories" ADD "llm_status" character varying NOT NULL DEFAULT 'pending'`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "memories" DROP COLUMN "llm_status"`);
    }
}
exports.CreateMemoriesTable1782011618513 = CreateMemoriesTable1782011618513;
//# sourceMappingURL=1782011618513-CreateMemoriesTable.js.map