import { MigrationInterface, QueryRunner } from "typeorm";

export class AddProductOwnership1778594523507 implements MigrationInterface {
    name = 'AddProductOwnership1778594523507'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "products" ADD "createdByUserId" uuid NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "createdByUserId"`);
    }

}
