"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateMemoriesTable1782010639928 = void 0;
class CreateMemoriesTable1782010639928 {
    name = 'CreateMemoriesTable1782010639928';
    async up(queryRunner) {
        await queryRunner.query(`CREATE TABLE "memories" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "raw_text" character varying NOT NULL, "embedding" vector(768), "metadata" jsonb, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_aaa0692d9496fe827b0568612f8" PRIMARY KEY ("id"))`);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE "memories"`);
    }
}
exports.CreateMemoriesTable1782010639928 = CreateMemoriesTable1782010639928;
//# sourceMappingURL=1782010639928-CreateMemoriesTable.js.map