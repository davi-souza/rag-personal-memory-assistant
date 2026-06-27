import { MigrationInterface, QueryRunner } from "typeorm";
export declare class CreateMemoriesTable1782151219027 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
