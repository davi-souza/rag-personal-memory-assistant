import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateMemoriesTable1782151219027 implements MigrationInterface {
    name = 'CreateMemoriesTable1782151219027'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "memories" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "raw_text" character varying NOT NULL, "embedding" vector(768), "metadata" jsonb, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "llm_status" character varying NOT NULL DEFAULT 'pending', CONSTRAINT "PK_aaa0692d9496fe827b0568612f8" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "memories"`);
    }

}
