import { MigrationInterface, QueryRunner } from "typeorm";
export declare class CreateMemoriesTable1782011618513 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
