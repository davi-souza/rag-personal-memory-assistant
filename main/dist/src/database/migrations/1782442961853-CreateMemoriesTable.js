"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateMemoriesTable1782442961853 = void 0;
class CreateMemoriesTable1782442961853 {
    name = 'CreateMemoriesTable1782442961853';
    async up(queryRunner) {
        await queryRunner.query(`CREATE TABLE "memories" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "raw_text" character varying NOT NULL, "embedding" vector(768), "metadata" jsonb, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "llm_status" character varying NOT NULL DEFAULT 'pending', CONSTRAINT "PK_aaa0692d9496fe827b0568612f8" PRIMARY KEY ("id"))`);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE "memories"`);
    }
}
exports.CreateMemoriesTable1782442961853 = CreateMemoriesTable1782442961853;
//# sourceMappingURL=1782442961853-CreateMemoriesTable.js.map